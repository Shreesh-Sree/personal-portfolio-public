"use client";

import { useState, useEffect } from "react";
import { ChevronRight, ChevronDown, Folder, FolderOpen, File, Loader2, AlertCircle } from "lucide-react";

interface FileTreeProps {
    githubUrl: string;
}

interface TreeNode {
    path: string;
    type: "tree" | "blob";
    name: string;
    children?: TreeNode[];
    expanded?: boolean;
}

interface GitHubTreeItem {
    path: string;
    mode: string;
    type: "tree" | "blob";
    sha: string;
    size?: number;
    url: string;
}

/**
 * FileTree - Interactive file tree component for GitHub repositories
 * Fetches and displays repository structure with expand/collapse functionality
 */
export function FileTree({ githubUrl }: FileTreeProps) {
    const [tree, setTree] = useState<TreeNode[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchRepoTree = async () => {
            try {
                setLoading(true);
                setError(null);

                // Parse GitHub URL to extract owner, repo, and branch
                const url = new URL(githubUrl);
                const pathParts = url.pathname.split("/").filter(Boolean);
                
                if (pathParts.length < 2) {
                    throw new Error("Invalid GitHub URL");
                }

                const owner = pathParts[0];
                const repo = pathParts[1];
                
                // Extract branch from URL if present, otherwise default to main
                let branch = "main";
                if (pathParts.includes("tree") && pathParts.length > 3) {
                    branch = pathParts[pathParts.indexOf("tree") + 1];
                }

                // Fetch repository tree from GitHub API
                const apiUrl = `https://api.github.com/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`;
                const response = await fetch(apiUrl);

                if (!response.ok) {
                    if (response.status === 404) {
                        throw new Error("Repository not found or branch doesn't exist. Trying 'master' branch...");
                    }
                    throw new Error(`Failed to fetch repository: ${response.statusText}`);
                }

                const data = await response.json();
                
                if (data.truncated) {
                    console.warn("Repository tree was truncated - showing partial structure");
                }

                // Build hierarchical tree structure
                const treeData = buildTree(data.tree);
                setTree(treeData);
            } catch (err) {
                // If main branch fails, try master
                if (err instanceof Error && err.message.includes("branch doesn't exist")) {
                    try {
                        const url = new URL(githubUrl);
                        const pathParts = url.pathname.split("/").filter(Boolean);
                        const owner = pathParts[0];
                        const repo = pathParts[1];
                        
                        const apiUrl = `https://api.github.com/repos/${owner}/${repo}/git/trees/master?recursive=1`;
                        const response = await fetch(apiUrl);
                        
                        if (response.ok) {
                            const data = await response.json();
                            const treeData = buildTree(data.tree);
                            setTree(treeData);
                            setError(null);
                            return;
                        }
                    } catch {
                        // Fall through to error handling
                    }
                }
                
                setError(err instanceof Error ? err.message : "Failed to load repository structure");
            } finally {
                setLoading(false);
            }
        };

        if (githubUrl) {
            fetchRepoTree();
        }
    }, [githubUrl]);

    // Build hierarchical tree from flat GitHub tree array
    const buildTree = (items: GitHubTreeItem[]): TreeNode[] => {
        const root: TreeNode[] = [];
        const pathMap = new Map<string, TreeNode>();

        // Sort items by path to ensure parents come before children
        const sortedItems = items.sort((a, b) => a.path.localeCompare(b.path));

        sortedItems.forEach(item => {
            const parts = item.path.split("/");
            const name = parts[parts.length - 1];
            
            const node: TreeNode = {
                path: item.path,
                type: item.type,
                name,
                children: item.type === "tree" ? [] : undefined,
                expanded: false,
            };

            pathMap.set(item.path, node);

            if (parts.length === 1) {
                // Root level item
                root.push(node);
            } else {
                // Find parent and add as child
                const parentPath = parts.slice(0, -1).join("/");
                const parent = pathMap.get(parentPath);
                if (parent && parent.children) {
                    parent.children.push(node);
                }
            }
        });

        return root;
    };

    // Toggle folder expand/collapse
    const toggleExpand = (node: TreeNode) => {
        node.expanded = !node.expanded;
        setTree([...tree]); // Trigger re-render
    };

    // Render individual tree node
    const renderNode = (node: TreeNode, depth: number = 0): React.ReactNode => {
        const isFolder = node.type === "tree";
        const Icon = isFolder ? (node.expanded ? FolderOpen : Folder) : File;
        const ChevronIcon = node.expanded ? ChevronDown : ChevronRight;

        return (
            <div key={node.path}>
                <div
                    className={`flex items-center gap-2 py-1 px-2 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors group ${
                        depth > 0 ? "ml-" + (depth * 4) : ""
                    }`}
                    style={{ paddingLeft: `${depth * 16 + 8}px` }}
                    onClick={() => isFolder && toggleExpand(node)}
                >
                    {isFolder && (
                        <ChevronIcon className="w-3 h-3 text-black/40 dark:text-white/40 shrink-0" />
                    )}
                    {!isFolder && <div className="w-3" />}
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${
                        isFolder 
                            ? "text-accent" 
                            : "text-black/60 dark:text-white/60"
                    }`} />
                    <span className="font-mono text-xs text-black/80 dark:text-white/80 truncate group-hover:text-accent transition-colors">
                        {node.name}
                    </span>
                </div>
                {isFolder && node.expanded && node.children && (
                    <div>
                        {node.children.map(child => renderNode(child, depth + 1))}
                    </div>
                )}
            </div>
        );
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <Loader2 className="w-5 h-5 animate-spin text-accent" />
                <span className="ml-3 font-mono text-xs text-black/60 dark:text-white/60 uppercase tracking-wider">
                    Loading_Tree...
                </span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center py-12 px-4">
                <AlertCircle className="w-6 h-6 text-red-500 mb-3" />
                <span className="font-mono text-xs text-black/70 dark:text-white/70 text-center">
                    {error}
                </span>
            </div>
        );
    }

    return (
        <div className="overflow-y-auto max-h-[500px] py-2 pr-2 scrollbar-thin scrollbar-thumb-black/20 dark:scrollbar-thumb-white/20 scrollbar-track-transparent">
            {tree.map(node => renderNode(node))}
        </div>
    );
}
