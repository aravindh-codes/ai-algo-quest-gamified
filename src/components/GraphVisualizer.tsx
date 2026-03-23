'use client';

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { Graph, GraphNode, GraphEdge } from "../types";

type Props = {
  graph: Graph;
  highlight?: string[];
  path?: string[];
  onNodeClick?: (id: string) => void;
  startNode?: string;
  endNode?: string;
};

export default function GraphVisualizer({ 
  graph, 
  highlight = [], 
  path = [], 
  onNodeClick, 
  startNode, 
  endNode 
}: Props) {
  const ref = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!ref.current || !graph || !graph.nodes) return;

    const svg = d3.select(ref.current);
    svg.selectAll("*").remove();

    const width = 700;
    const height = 500;

    // Hardened data preparation
    const safeNodes = (Array.isArray(graph.nodes) ? graph.nodes : []).map((n) => ({ ...n }));
    const safeEdges = (Array.isArray(graph.edges) ? graph.edges : []).map((e) => ({ 
      source: e.source, 
      target: e.target, 
      weight: e.weight ?? 1 
    }));

    // Definitions and Markers
    const defs = svg.append("defs");
    
    defs.append("marker")
      .attr("id", "arrowhead")
      .attr("viewBox", "0 -5 10 10")
      .attr("refX", 25)
      .attr("refY", 0)
      .attr("markerWidth", 8)
      .attr("markerHeight", 8)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,-5L10,0L0,5")
      .attr("fill", "#64748b");

    // Glow filter for highlighted nodes
    const filter = defs.append("filter").attr("id", "glow");
    filter.append("feGaussianBlur").attr("stdDeviation", "3").attr("result", "coloredBlur");
    const feMerge = filter.append("feMerge");
    feMerge.append("feMergeNode").attr("in", "coloredBlur");
    feMerge.append("feMergeNode").attr("in", "SourceGraphic");

    const simulation = d3
      .forceSimulation(safeNodes as any)
      .force("link", d3.forceLink(safeEdges as any).id((d: any) => d.id).distance(100))
      .force("charge", d3.forceManyBody().strength(-400))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide(45));

    const link = svg
      .append("g")
      .selectAll("line")
      .data(safeEdges)
      .join("line")
      .attr("stroke", "#334155")
      .attr("stroke-width", (d: any) => Math.max(1.5, d.weight || 0))
      .attr("marker-end", "url(#arrowhead)");

    const linkLabels = svg
      .append("g")
      .selectAll("text")
      .data(safeEdges.filter((l: any) => l.weight && l.weight !== 1))
      .join("text")
      .attr("fill", "#64748b")
      .attr("font-size", 10)
      .attr("font-weight", "500")
      .attr("text-anchor", "middle");

    const node = svg
      .append("g")
      .selectAll("g")
      .data(safeNodes)
      .join("g")
      .style("cursor", "grab")
      .on("click", (event: any, d: any) => {
        event.stopPropagation();
        if (onNodeClick) onNodeClick(d.id);
      })
      .call(
        (d3
          .drag<SVGGElement, any>() as any)
          .on("start", (event: any, d: any) => {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on("drag", (event: any, d: any) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on("end", (event: any, d: any) => {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          })
      );

    // Outer glow circles
    node.append("circle")
      .attr("r", 25)
      .attr("fill", "none")
      .attr("stroke", (d: any) => {
        if (d.id === startNode) return "#10B981";
        if (d.id === endNode) return "#F59E0B";
        if (highlight.includes(d.id)) return "#06B6D4";
        return "none";
      })
      .attr("stroke-width", 4)
      .attr("stroke-opacity", 0.4)
      .attr("filter", (d: any) => (highlight.includes(d.id) || d.id === startNode || d.id === endNode) ? "url(#glow)" : "none");

    // Main node circles
    node.append("circle")
      .attr("r", 20)
      .attr("fill", (d: any) => {
        if (d.id === startNode) return "#065F46";
        if (d.id === endNode) return "#78350F";
        if (highlight.includes(d.id)) return "#0E7490";
        return "#1e293b";
      })
      .attr("stroke", (d: any) => {
        if (d.id === startNode) return "#34D399";
        if (d.id === endNode) return "#FBBF24";
        if (highlight.includes(d.id)) return "#22D3EE";
        return "#475569";
      })
      .attr("stroke-width", 2);

    // Node text labels
    node.append("text")
      .attr("text-anchor", "middle")
      .attr("dy", 5)
      .attr("fill", "#f8fafc")
      .attr("font-size", 12)
      .attr("font-weight", "bold")
      .attr("pointer-events", "none")
      .text((d: any) => d.label || d.id);

    // Traversal Order indicator (badge with number)
    const highlightedNodes = node.filter((d: any) => highlight.includes(d.id));
    
    highlightedNodes.append("circle")
      .attr("r", 9)
      .attr("cx", 15)
      .attr("cy", -15)
      .attr("fill", "#8B5CF6")
      .attr("stroke", "#ede9fe")
      .attr("stroke-width", 1.5);

    highlightedNodes.append("text")
      .attr("x", 15)
      .attr("y", -12)
      .attr("text-anchor", "middle")
      .attr("fill", "white")
      .attr("font-size", 9)
      .attr("font-weight", "bold")
      .text((d: any) => highlight.indexOf(d.id) + 1);

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x || 0)
        .attr("y1", (d: any) => d.source.y || 0)
        .attr("x2", (d: any) => d.target.x || 0)
        .attr("y2", (d: any) => d.target.y || 0);

      linkLabels
        .attr("x", (d: any) => ((d.source.x || 0) + (d.target.x || 0)) / 2)
        .attr("y", (d: any) => ((d.source.y || 0) + (d.target.y || 0)) / 2 - 8);

      node.attr("transform", (d: any) => `translate(${d.x || 0},${d.y || 0})`);
    });

    return () => {
      simulation.stop();
    };
  }, [graph, highlight, path, startNode, endNode, onNodeClick]);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-700 shadow-inner" style={{ background: 'linear-gradient(135deg, #020617 0%, #0f172a 100%)' }}>
      <div className="px-4 py-2 border-b border-slate-800 flex items-center gap-4 text-[10px] text-slate-500 font-medium uppercase tracking-tight">
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span> Start</div>
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></span> End</div>
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]"></span> Path</div>
        <div className="ml-auto opacity-70">Click to Select • Drag to Move</div>
      </div>
      <svg ref={ref} width="100%" height="500" viewBox="0 0 700 500" preserveAspectRatio="xMidYMid meet" />
    </div>
  );
}
