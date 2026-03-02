import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

export const IcosahedronViz: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 400;
    const height = 400;
    const svg = d3.select(svgRef.current)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .style('width', '100%')
      .style('height', 'auto');

    svg.selectAll('*').remove();

    const g = svg.append('g')
      .attr('transform', `translate(${width / 2}, ${height / 2})`);

    // Icosahedron vertices (simplified 2D projection with rotation)
    const phi = (1 + Math.sqrt(5)) / 2;
    const vertices: [number, number, number][] = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];

    const edges: [number, number][] = [];
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        const d2 = Math.pow(vertices[i][0] - vertices[j][0], 2) +
                   Math.pow(vertices[i][1] - vertices[j][1], 2) +
                   Math.pow(vertices[i][2] - vertices[j][2], 2);
        if (Math.abs(d2 - 4) < 0.1) {
          edges.push([i, j]);
        }
      }
    }

    let angleX = 0;
    let angleY = 0;

    const render = () => {
      angleX += 0.01;
      angleY += 0.015;

      const rotated = vertices.map(v => {
        // Rotate Y
        let x = v[0] * Math.cos(angleY) + v[2] * Math.sin(angleY);
        let z = -v[0] * Math.sin(angleY) + v[2] * Math.cos(angleY);
        let y = v[1];

        // Rotate X
        let y2 = y * Math.cos(angleX) - z * Math.sin(angleX);
        let z2 = y * Math.sin(angleX) + z * Math.cos(angleX);
        
        const scale = 80;
        return [x * scale, y2 * scale, z2];
      });

      const lineData = edges.map(edge => ({
        x1: rotated[edge[0]][0],
        y1: rotated[edge[0]][1],
        x2: rotated[edge[1]][0],
        y2: rotated[edge[1]][1],
        z: (rotated[edge[0]][2] + rotated[edge[1]][2]) / 2
      }));

      const lines = g.selectAll('line').data(lineData);

      lines.enter()
        .append('line')
        .merge(lines as any)
        .attr('x1', d => d.x1)
        .attr('y1', d => d.y1)
        .attr('x2', d => d.x2)
        .attr('y2', d => d.y2)
        .attr('stroke', '#00f2ff')
        .attr('stroke-width', 1)
        .attr('stroke-opacity', d => Math.max(0.1, (d.z + 3) / 6));

      const circles = g.selectAll('circle').data(rotated);
      circles.enter()
        .append('circle')
        .attr('r', 3)
        .merge(circles as any)
        .attr('cx', d => d[0])
        .attr('cy', d => d[1])
        .attr('fill', '#f27d26')
        .attr('fill-opacity', d => Math.max(0.2, (d[2] + 3) / 6));
    };

    const timer = d3.timer(render);
    return () => timer.stop();
  }, []);

  return (
    <div className="relative w-full aspect-square max-w-[400px] mx-auto">
      <svg ref={svgRef} className="drop-shadow-[0_0_15px_rgba(0,242,255,0.3)]" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-full h-full border border-dashed border-white/10 rounded-full animate-[spin_20s_linear_infinite]" />
      </div>
    </div>
  );
};
