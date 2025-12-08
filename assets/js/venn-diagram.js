/* ==========================================================================
   Interactive Venn Diagram for Research Publications
   ========================================================================== */

(function() {
  'use strict';

  // Wait for DOM, D3, and venn.js to be ready
  function initWhenReady() {
    if (typeof d3 === 'undefined' || typeof venn === 'undefined') {
      setTimeout(initWhenReady, 100);
      return;
    }

    document.addEventListener('DOMContentLoaded', function() {
      // Get publications data from the page
      const publicationsData = getPublicationsData();
      if (!publicationsData || publicationsData.length === 0) {
        console.warn('No publications data found');
        return;
      }

      // Get custom points data from the page
      const customPointsData = getCustomPointsData();

      // Initialize the Venn diagram
      initVennDiagram(publicationsData, customPointsData);
    });
  }

  initWhenReady();

  /**
   * Extract publications data from Jekyll
   * Publications should be available in a script tag with id="publications-data"
   */
  function getPublicationsData() {
    const dataScript = document.getElementById('publications-data');
    if (dataScript) {
      try {
        return JSON.parse(dataScript.textContent);
      } catch (e) {
        console.error('Error parsing publications data:', e);
        return null;
      }
    }
    return null;
  }

  /**
   * Extract custom points data from the page
   * Custom points should be available in a script tag with id="custom-points-data"
   */
  function getCustomPointsData() {
    const dataScript = document.getElementById('custom-points-data');
    if (dataScript) {
      try {
        return JSON.parse(dataScript.textContent);
      } catch (e) {
        console.error('Error parsing custom points data:', e);
        return [];
      }
    }
    return [];
  }

  /**
   * Initialize the Venn diagram with publications and custom points
   */
  function initVennDiagram(publications, customPoints) {
    const svgElement = document.getElementById('venn-svg');
    const contentDiv = document.getElementById('venn-content');
    const parentDiv = document.getElementById('venn-diagram');
    
    if (!svgElement || !contentDiv || !parentDiv) {
      console.error('Venn diagram elements not found');
      return;
    }

    // Define the four research topics
    const topics = ['Robotics', 'Deep Learning', 'Control Theory', 'Signal Processing'];
    
    // Get SVG dimensions - use width from parent div
    const width = parentDiv.getBoundingClientRect().width || 800;
    const height = 300;
    
    // Only set attributes if they're not already set
    // if (!widthAttr) {
    //   svgElement.setAttribute('width', width);
    // }
    svgElement.setAttribute('width', width);
    svgElement.setAttribute('height', height);

    // Clear any existing content
    svgElement.innerHTML = '';

    // Create D3 selection
    const svg = d3.select('#venn-svg');

    // Define circle sets for venn.js
    // For a 4-circle diagram, we need to define all possible intersections
    const sets = [
      { sets: ['Robotics'], size: 60, label: 'Robotics' },
      { sets: ['Deep Learning'], size: 60, label: 'Deep Learning' },
      { sets: ['Control Theory'], size: 60, label: 'Control Theory' },
      { sets: ['Signal Processing'], size: 30, label: 'Signal Processing' },
      { sets: ['Robotics', 'Deep Learning'], size: 10 },
      { sets: ['Robotics', 'Control Theory'], size: 10 },
      { sets: ['Deep Learning', 'Control Theory'], size: 10 },
      { sets: ['Deep Learning', 'Signal Processing'], size: 10 },
      { sets: ['Robotics', 'Deep Learning', 'Control Theory'], size: 5 },
      { sets: ['Robotics', 'Deep Learning', 'Control Theory', 'Signal Processing'], size: 0 },
      { sets: ['Control Theory', 'Signal Processing'], size: 0 },
      { sets: ['Robotics', 'Signal Processing'], size: 0 },
    ];

    // Calculate layout using venn.js
    // const solution = venn.venn(sets);
    const circle_radius = 10;

    const solution = {
        "Robotics": {
            "x": -3/2*circle_radius,
            "y": 0,
            "radius": circle_radius
        },
        "Deep Learning": {
            "x": 0,
            "y": 0,
            "radius": circle_radius
        },
        "Control Theory": {
            "x": -3/4*circle_radius,
            "y": 6/5*circle_radius,
            "radius": circle_radius*4/5
        },
        "Signal Processing": {
            "x": 3.2/2*circle_radius,
            "y": 0,
            "radius": circle_radius*4/5
        }
    };

    // Define label positions (in the same coordinate system as solution)
    const labelPositions = {
        "Robotics": {
            "x": -3/2*circle_radius,
            "y": -1/2*circle_radius
        },
        "Deep Learning": {
            "x": null,
            "y": -1/2*circle_radius
        },
        "Control Theory": {
            "x": null,
            "y": 3/2*circle_radius
        },
        "Signal Processing": {
            "x": 3.4/2*circle_radius,
            "y": null
        }
    };

    // Define hardcoded publication positions (in the same coordinate system as solution)
    // Keyed by publication title
    const publicationPositions = {
        // Example positions - update these with actual publication titles and desired coordinates
        // "Publication Title": { "x": 0, "y": 0 },
        "Learning Policies for Dynamic Coalition Formation in Multi-Robot Task Allocation": { "x": -3/4*circle_radius, "y": -1/4*circle_radius },
        "A Bayesian Approach to D2D Proximity Estimation using Radio CSI Measurements": { "x": 3.2/2*circle_radius, "y": 1/4*circle_radius},
        "CSI-Based Proximity Estimation: Data-Driven and Model-Based Approaches": { "x": .92*circle_radius, "y": 0},
        "Robust Multi-Agent Decision-Making in Finite-Population Games": { "x": -3/4*circle_radius, "y": circle_radius},
    };

    // Build custom points positions object from custom points data
    // Positions are already in the customPoints array, but we'll extract them for scaling
    const customPointsPositions = {};
    if (customPoints && customPoints.length > 0) {
      customPoints.forEach(function(point) {
        if (point.x !== null && point.x !== undefined && 
            point.y !== null && point.y !== undefined) {
          customPointsPositions[point.id] = { x: point.x, y: point.y };
        }
      });
    }

    // const solution = {
    //     "Robotics": {
    //         "x": 6.248722766751415,
    //         "y": 0.00027012065686841144,
    //         "size": 60,
    //         "radius": 4.370193722368317
    //     },
    //     "Deep Learning": {
    //         "x": 0.0006075689227276139,
    //         "y": -0.0006303538484396097,
    //         "size": 60,
    //         "radius": 4.370193722368317
    //     },
    //     "Control Theory": {
    //         "x": 3.125449183538815,
    //         "y": -5.411202249922589,
    //         "size": 60,
    //         "radius": 4.370193722368317
    //     },
    //     "Signal Processing": {
    //         "x": -4.852665829115289,
    //         "y": 0.0008390940920257996,
    //         "size": 30,
    //         "radius": 3.0901936161855166
    //     }
    // };
    
    console.log('solution', solution);
    
    // Convert solution object to array format with sets information
    const circlesArray = convertSolutionToArray(solution, sets, labelPositions);
    
    // Scale and center the diagram manually
    const result = scaleAndCenterSolution(circlesArray, width, height, publicationPositions, publications, customPointsPositions, customPoints);
    const circles = result.circles;
    const scaledPublicationPositions = result.publicationPositions;
    const scaledCustomPointsPositions = result.customPointsPositions;
    
    // Draw circles
    const circleGroup = svg.append('g').attr('class', 'venn-circles');
    const circlesSelection = circleGroup.selectAll('circle')
      .data(circles)
      .enter()
      .append('circle')
      .attr('r', function(d) { return d.radius; })
      .attr('cx', function(d) { return d.x; })
      .attr('cy', function(d) { return d.y; })
      .style('fill', function(d) {
        const sets = Array.isArray(d.sets) ? d.sets : [d.sets];
        return getTopicColor(sets[0]);
      })
      .style('fill-opacity', 0.3)
      .style('stroke', function(d) {
        const sets = Array.isArray(d.sets) ? d.sets : [d.sets];
        return getTopicColor(sets[0]);
      })
      .style('stroke-width', 2)
    //   .style('cursor', 'pointer')
    //   .on('mouseenter', function() {
    //     d3.select(this).style('fill-opacity', 0.5);
    //   })
    //   .on('mouseleave', function() {
    //     d3.select(this).style('fill-opacity', 0.3);
    //   });
    .style('pointer-events', 'none'); // Don't intercept mouse events

    // Add labels for single-set circles only
    const labelGroup = svg.append('g').attr('class', 'venn-labels');
    const labels = labelGroup.selectAll('text')
      .data(circles.filter(function(d) {
        const sets = Array.isArray(d.sets) ? d.sets : [d.sets];
        return sets.length === 1;
      }))
      .enter()
      .append('text')
      .attr('x', function(d) { return d.labelX; })
      .attr('y', function(d) { return d.labelY; })
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'middle')
      .text(function(d) {
        const sets = Array.isArray(d.sets) ? d.sets : [d.sets];
        return d.label || sets[0];
      })
      .style('font-size', '14px')
      .style('font-weight', 'bold')
      .style('fill', '#333')
      .style('pointer-events', 'none')
      .style('user-select', 'none');

    // Add publication points to the diagram using hardcoded positions
    addPublicationPoints(svg, publications, scaledPublicationPositions, contentDiv);

    // Add custom points to the diagram
    if (customPoints && customPoints.length > 0) {
      addCustomPoints(svg, customPoints, scaledCustomPointsPositions, contentDiv);
    }

    // Add legend to the bottom right corner
    addLegend(svg, width, height);

    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function() {
        // Get fresh data
        const freshPublications = getPublicationsData();
        const freshCustomPoints = getCustomPointsData();
        // Reinitialize on resize
        initVennDiagram(freshPublications, freshCustomPoints);
      }, 250);
    });
  }

  /**
   * Convert solution object to array format with sets information
   * @param {Object} solution - Solution object with circle positions
   * @param {Array} originalSets - Original sets array with sets and labels
   * @param {Object} labelPositions - Optional object with label positions (same structure as solution)
   */
  function convertSolutionToArray(solution, originalSets, labelPositions) {
    const circlesArray = [];
    
    // Convert solution object to array
    // venn.js solution keys match the set identifiers
    // For single sets: key is the topic name (e.g., "Robotics")
    // For intersections: key is the sorted, joined topic names (e.g., "Robotics|Deep Learning")
    Object.keys(solution).forEach(function(key) {
      const circleData = solution[key];
      
      // Find matching set from originalSets
      // Match by checking if the key equals the set name (for single sets)
      // or equals the sorted, joined set names (for intersections)
      const matchedSet = originalSets.find(function(set) {
        if (Array.isArray(set.sets)) {
          // For arrays, check if sorted and joined matches the key
          const normalizedKey = set.sets.slice().sort().join('|');
          return normalizedKey === key;
        } else {
          // For single values, direct match
          return set.sets === key;
        }
      });
      
      if (matchedSet) {
        // Get label position if available
        const labelData = labelPositions[key];
        
        circlesArray.push({
          sets: matchedSet.sets,
          x: circleData.x,
          y: circleData.y,
          radius: circleData.radius,
          size: circleData.size,
          label: matchedSet.label,
          labelX: labelData.x,
          labelY: labelData.y
        });
      }
    });
    
    return circlesArray;
  }

  /**
   * Scale and center the venn solution to fit the SVG
   */
  function scaleAndCenterSolution(circlesArray, width, height, publicationPositions, publications, customPointsPositions, customPoints) {
    // Find bounding box
    let minX = Infinity, maxX = -Infinity;
    let minY = Infinity, maxY = -Infinity;

    circlesArray.forEach(function(circle) {
        circle.labelX = circle.labelX ? circle.labelX : circle.x;
        circle.labelY = circle.labelY ? circle.labelY : circle.y;
      });
    
    circlesArray.forEach(function(circle) {
      minX = Math.min(minX, circle.x - circle.radius);
      maxX = Math.max(maxX, circle.x + circle.radius);
      minY = Math.min(minY, circle.y - circle.radius);
      maxY = Math.max(maxY, circle.y + circle.radius);
    });
    
    const solutionWidth = maxX - minX;
    const solutionHeight = maxY - minY;
    
    // Calculate scale to fit with padding
    const padding = 5;
    const scale = Math.min(
      (width - 2 * padding) / solutionWidth,
      (height - 2 * padding) / solutionHeight
    );
    
    // Center and scale
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    const offsetX = width / 2 - centerX * scale;
    const offsetY = height / 2 - centerY * scale;
    
    const scaledCircles = circlesArray.map(function(circle) {
      return {
        sets: circle.sets,
        x: circle.x * scale + offsetX,
        y: circle.y * scale + offsetY,
        radius: circle.radius * scale,
        size: circle.size,
        label: circle.label,
        labelX: circle.labelX !== null && circle.labelX !== undefined ? circle.labelX * scale + offsetX : null,
        labelY: circle.labelY !== null && circle.labelY !== undefined ? circle.labelY * scale + offsetY : null
      };
    });

    // Scale publication positions
    const scaledPublicationPositions = {};
    publications.forEach(function(pub) {
      const position = publicationPositions[pub.title];
      if (position && position.x !== null && position.x !== undefined && 
          position.y !== null && position.y !== undefined) {
        scaledPublicationPositions[pub.title] = {
          x: position.x * scale + offsetX,
          y: position.y * scale + offsetY
        };
      }
    });

    // Scale custom points positions
    const scaledCustomPointsPositions = {};
    if (customPoints && customPoints.length > 0) {
      customPoints.forEach(function(point) {
        const position = customPointsPositions[point.id];
        if (position && position.x !== null && position.x !== undefined && 
            position.y !== null && position.y !== undefined) {
          scaledCustomPointsPositions[point.id] = {
            x: position.x * scale + offsetX,
            y: position.y * scale + offsetY
          };
        }
      });
    }
    
    return {
      circles: scaledCircles,
      publicationPositions: scaledPublicationPositions,
      customPointsPositions: scaledCustomPointsPositions
    };
  }

  /**
   * Get color for a topic
   */
  function getTopicColor(topic) {
    const colors = {
    //   'Robotics': '#FF6B6B',
    //   'Deep Learning': '#4ECDC4',
    //   'Control Theory': '#45B7D1',
    //   'Signal Processing': '#FFA07A'
        // "Robotics": "#0081a7",
        // "Deep Learning": "#e63946",
        // "Control Theory": "#335c67",
        // "Signal Processing": "#9e2a2b"
        "Robotics": "#118ab2",
        "Deep Learning": "#ef476f",
        "Control Theory": "#06d6a0",
        "Signal Processing": "#78290f"
    };
    return colors[topic] || '#999';
  }

  /**
   * Group publications by their topic intersection regions
   */
  function groupPublicationsByRegion(publications, topics) {
    const regions = {};
    
    publications.forEach(function(pub, index) {
      if (!pub.topics || pub.topics.length === 0) {
        return;
      }
      
      // Sort topics to create consistent region keys
      const pubTopics = pub.topics.slice().sort();
      const regionKey = pubTopics.join('|');
      
      if (!regions[regionKey]) {
        regions[regionKey] = [];
      }
      regions[regionKey].push({...pub, index: index});
    });
    
    return regions;
  }

  /**
   * Add publication points to the Venn diagram using hardcoded positions
   */
  function addPublicationPoints(svg, publications, scaledPublicationPositions, contentDiv) {
    const pointGroup = svg.append('g').attr('class', 'publication-points');
    
    // Add points for each publication that has a hardcoded position
    publications.forEach(function(pub) {
      const position = scaledPublicationPositions[pub.title];
      if (position && position.x !== null && position.x !== undefined && 
          position.y !== null && position.y !== undefined) {
        addPoint(pointGroup, pub, position.x, position.y, contentDiv);
      }
    });
  }

  /**
   * Add a single publication point at the specified coordinates
   */
  function addPoint(group, publication, x, y, contentDiv) {
    
    // Create point using D3
    const point = group.append('circle')
      .attr('class', 'publication-point')
      .attr('cx', x)
      .attr('cy', y)
      .attr('r', 6)
      .style('fill', '#333')
      .style('stroke', '#fff')
      .style('stroke-width', 2)
      .style('cursor', 'pointer')
      .style('opacity', 0.8)
      .style('pointer-events', 'auto'); // Ensure points can receive mouse events
    
    // Add click events to select publication
    point.on('click', function(event) {
      event.stopPropagation(); // Prevent event bubbling
      showContent(publication, contentDiv);
      
      // Update visual state - remove selection from all points
      d3.select('#venn-svg').selectAll('.publication-point, .custom-point')
        .style('opacity', 0.8)
        .attr('r', 6)
        .classed('selected', false);
      
      // Highlight selected point
      point.style('opacity', 1).attr('r', 8).classed('selected', true);
    })
    .on('mouseenter', function(event) {
      event.stopPropagation();
      point.style('opacity', 0.9).attr('r', 7);
    })
    .on('mouseleave', function(event) {
      event.stopPropagation();
      // Only reset if not selected
      if (!point.classed('selected')) {
        point.style('opacity', 0.8).attr('r', 6);
      }
    });
  }

  /**
   * Add custom points to the Venn diagram
   */
  function addCustomPoints(svg, customPoints, scaledCustomPointsPositions, contentDiv) {
    const pointGroup = svg.append('g').attr('class', 'custom-points');
    
    // Add points for each custom point that has a position
    customPoints.forEach(function(point) {
      const position = scaledCustomPointsPositions[point.id];
      if (position && position.x !== null && position.x !== undefined && 
          position.y !== null && position.y !== undefined) {
        addCustomPoint(pointGroup, point, position.x, position.y, contentDiv);
      }
    });
  }

  /**
   * Add a single custom point at the specified coordinates
   */
  function addCustomPoint(group, point, x, y, contentDiv) {
    // Use specified color or default to #666
    const pointColor = point.color || '#666';
    
    // Check if this point should have a dashed outer circle (ongoing work)
    const isDashed = point.dashed === true;
    
    // Create dashed outer circle only if flagged as ongoing work
    let outerCircle = null;
    if (isDashed) {
      outerCircle = group.append('circle')
        .attr('class', 'custom-point-outer')
        .attr('cx', x)
        .attr('cy', y)
        .attr('r', 9)
        .style('fill', 'none')
        .style('stroke', pointColor)
        .style('stroke-width', 1.5)
        .style('stroke-dasharray', '3,3')
        .style('opacity', 0.8)
        .style('pointer-events', 'none');
    }
    
    // Create point using D3 - using different styling to distinguish from publications
    const circle = group.append('circle')
      .attr('class', 'custom-point')
      .attr('cx', x)
      .attr('cy', y)
      .attr('r', 6)
      .style('fill', pointColor)
      .style('stroke', '#fff')
      .style('stroke-width', 2)
      .style('cursor', 'pointer')
      .style('opacity', 0.8)
      .style('pointer-events', 'auto');
    
    // Add click events to select custom point
    circle.on('click', function(event) {
      event.stopPropagation();
      showCustomPointContent(point, contentDiv);
      
      // Update visual state - remove selection from all points
      d3.select('#venn-svg').selectAll('.publication-point, .custom-point')
        .style('opacity', 0.8)
        .attr('r', 6)
        .classed('selected', false);
      
      if (outerCircle) {
        d3.select('#venn-svg').selectAll('.custom-point-outer')
          .attr('r', 9);
      }
      
      // Highlight selected point
      circle.style('opacity', 1).attr('r', 8).classed('selected', true);
      if (outerCircle) {
        outerCircle.attr('r', 11);
      }
    })
    .on('mouseenter', function(event) {
      event.stopPropagation();
      circle.style('opacity', 0.9).attr('r', 7);
      if (outerCircle) {
        outerCircle.attr('r', 10);
      }
    })
    .on('mouseleave', function(event) {
      event.stopPropagation();
      // Only reset if not selected
      if (!circle.classed('selected')) {
        circle.style('opacity', 0.8).attr('r', 6);
        if (outerCircle) {
          outerCircle.attr('r', 9);
        }
      }
    });
  }

  /**
   * Show publication details in content div
   */
  function showContent(publication, contentDiv) {
    // Extract year from date
    const year = publication.date ? new Date(publication.date).getFullYear() : '';
    
    // Build content HTML
    let content = '<div class="venn-content-inner">';
    content += '<h3 class="venn-content-title"><a href="' + escapeHtml(publication.permalink) + '" target="_blank">' + escapeHtml(publication.title) + '</a></h3>';
    content += '<p class="venn-content-authors">' + publication.authors + '</p>';

    if (publication.summary) {
      content += '<p class="venn-content-description">' + publication.summary + '</p>';
    }
    
    // Check for HTML version first, then fall back to plain text
    // if (publication.citation_html) {
    //   content += '<p class="venn-content-citation">' + publication.citation_html + '</p>';
    // } else if (publication.citation) {
    //   content += '<p class="venn-content-citation">' + escapeHtml(publication.citation) + '</p>';
    // }
    
    if (publication.venue) {
      content += '<p class="venn-content-venue"><strong>Venue:</strong> ' + escapeHtml(publication.venue) + '</p>';
    }
    
    if (year) {
      content += '<p class="venn-content-year"><strong>Year:</strong> ' + year + '</p>';
    }
    
    // if (publication.topics && publication.topics.length > 0) {
    //   content += '<p class="venn-content-topics"><strong>Topics:</strong> ' + publication.topics.join(', ') + '</p>';
    // }
    
    if (publication.paperurl) {
      content += '<p class="venn-content-link"><a href="' + escapeHtml(publication.paperurl) + '" target="_blank">Access paper</a></p>';
    }
    
    content += '</div>';
    
    contentDiv.innerHTML = content;
    contentDiv.style.display = 'block';
  }

  /**
   * Show custom point content in content div
   */
  function showCustomPointContent(point, contentDiv) {
    // Build content HTML
    let content = '<div class="venn-content-inner">';
    content += '<h3 class="venn-content-title">' + escapeHtml(point.title || point.id) + '</h3>';
    
    // Check for HTML version first, then fall back to plain text
    if (point.text_html) {
      content += '<p class="venn-content-text">' + point.text_html + '</p>';
    } else if (point.text) {
      content += '<p class="venn-content-text">' + escapeHtml(point.text) + '</p>';
    }
    
    if (point.description_html) {
      content += '<p class="venn-content-description">' + point.description_html + '</p>';
    } else if (point.description) {
      content += '<p class="venn-content-description">' + escapeHtml(point.description) + '</p>';
    }
    
    if (point.url) {
      content += '<p class="venn-content-link"><a href="' + escapeHtml(point.url) + '" target="_blank">Learn more →</a></p>';
    }
    
    content += '</div>';
    
    contentDiv.innerHTML = content;
    contentDiv.style.display = 'block';
  }

  /**
   * Add legend to the bottom right corner of the SVG
   */
  function addLegend(svg, width, height) {
    const legendGroup = svg.append('g').attr('class', 'venn-legend');
    
    // Position legend in bottom right with padding
    const padding = 10;
    const legendX = width - 180; // Approximate width of legend
    const legendY = height - 60; // Approximate height of legend
    
    // Get computed styles for theme-aware colors
    const getComputedStyleValue = function(property) {
      if (typeof window !== 'undefined' && window.getComputedStyle) {
        const root = document.documentElement;
        return window.getComputedStyle(root).getPropertyValue(property).trim();
      }
      return null;
    };
    
    const bgColor = getComputedStyleValue('--background-color') || '#fff';
    const borderColor = getComputedStyleValue('--border-color') || '#ddd';
    const textColor = getComputedStyleValue('--text-color') || '#333';
    
    // Background rectangle for better visibility
    const bgRect = legendGroup.append('rect')
      .attr('x', legendX - 5)
      .attr('y', legendY - 35)
      .attr('width', 170)
      .attr('height', 62)
      .attr('rx', 5)
      .style('fill', bgColor)
      .style('fill-opacity', 0.9)
      .style('stroke', borderColor)
      .style('stroke-width', 1);
    
    // Current Interests point example (custom point without dashed circle)
    const interestsPoint = legendGroup.append('circle')
      .attr('cx', legendX + 10)
      .attr('cy', legendY - 25)
      .attr('r', 6)
      .style('fill', '#DDD')
      .style('stroke', '#fff')
      .style('stroke-width', 2);
    
    // Current Interests label
    legendGroup.append('text')
      .attr('x', legendX + 25)
      .attr('y', legendY - 21)
      .style('font-size', '12px')
      .style('fill', textColor)
      .text('Current Interests');
    
    // Publication point example
    const pubPoint = legendGroup.append('circle')
      .attr('cx', legendX + 10)
      .attr('cy', legendY - 5)
      .attr('r', 6)
      .style('fill', '#333')
      .style('stroke', '#fff')
      .style('stroke-width', 2);
    
    // Publication label
    legendGroup.append('text')
      .attr('x', legendX + 25)
      .attr('y', legendY - 1)
      .style('font-size', '12px')
      .style('fill', textColor)
      .text('Publications');
    
    // Ongoing work point example (with dashed circle)
    const ongoingOuter = legendGroup.append('circle')
      .attr('cx', legendX + 10)
      .attr('cy', legendY + 15)
      .attr('r', 9)
      .style('fill', 'none')
      .style('stroke', '#666')
      .style('stroke-width', 1.5)
      .style('stroke-dasharray', '3,3');
    
    const ongoingPoint = legendGroup.append('circle')
      .attr('cx', legendX + 10)
      .attr('cy', legendY + 15)
      .attr('r', 6)
      .style('fill', '#666')
      .style('stroke', '#fff')
      .style('stroke-width', 2);
    
    // Ongoing work label
    legendGroup.append('text')
      .attr('x', legendX + 25)
      .attr('y', legendY + 19)
      .style('font-size', '12px')
      .style('fill', textColor)
      .text('Ongoing work');
  }

  /**
   * Escape HTML to prevent XSS
   */
  function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
})();
