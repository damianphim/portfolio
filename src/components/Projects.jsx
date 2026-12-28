// Project section

import React from 'react';
import styled from 'styled-components';

const ProjectsSection = styled.div`
  container-type: inline-size;
`;

// Container for the projects section, using a responsive grid layout
const ProjectsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  padding: 50px 20px;
  background-color: transparent;

  /* Four 300px cards, three gaps and the container padding. */
  @container (min-width: 1300px) {
    grid-template-columns: repeat(4, 1fr);

    & > :nth-child(5) {
      grid-column-start: 2;
    }
  }
`;

// Styled component for individual project cards
const ProjectCard = styled.div`
  background-color: ${(props) => props.theme.background};
  color: ${(props) => props.theme.color};
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 6px ${(props) => props.theme.boxShadowColor};
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 6px 10px ${(props) => props.theme.boxShadowColor};
    pointer-events: auto;
  }
`;

// Styled title for the project card
const ProjectTitle = styled.h2`
  margin-top: 0;
`;

// Styled description for the project card
const ProjectDescription = styled.p`
  font-size: 1em;
  line-height: 1.4;
`;

// Tech tags for showing stack used
const TagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
`;

const Tag = styled.span`
  background-color: ${(props) => props.theme.boxShadowColor};
  color: ${(props) => props.theme.color};
  padding: 3px 9px;
  border-radius: 20px;
  font-size: 0.75em;
  border: 1px solid ${(props) => props.theme.color};
  opacity: 0.8;
`;

// Styled link for viewing the project
const ProjectLink = styled.a`
  pointer-events: auto;
  display: inline-block;
  margin-top: 10px;
  margin-right: 12px;
  color: ${(props) => props.theme.linkColor};
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

const SectionTitle = styled.h1`
  text-align: center;
  margin-bottom: 10px;
`;

const projects = [
  {
    title: 'Symbolos',
    description:
      'Led a three-person engineering team building an academic planning platform for 100+ users. Students can search courses, track degree progress, and get personalized advising. I built PostgreSQL queries that let students search across 2,170 courses.',
    liveLink: 'https://symbolos.ca',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Anthropic API', 'Pandas', 'Vercel'],
  },
  {
    title: 'LLM API Benchmarking',
    description:
      'Collected 425 measurements across 11 LLM API endpoints to compare time to first token, throughput, and cost. Built an interactive dashboard and wrote 117 automated tests for the benchmarking suite.',
    liveLink: 'https://ai-benchmarks-eight.vercel.app',
    tags: ['Python', 'NumPy', 'pandas', 'Flask', 'Plotly', 'pytest'],
  },
  {
    title: 'Opportunity Hub',
    description:
      'Built a dashboard for finding research programs, fellowships, internships, and grants in computer science and AI policy. An automated pipeline collects listings, removes duplicates, and sends a weekly digest.',
    tags: ['JavaScript', 'Google Apps Script', 'Data pipelines'],
  },
  {
    title: 'AccessPilot',
    description:
      'Built a VS Code extension that checks web code against WCAG accessibility guidelines with axe-core and suggests fixes directly in the editor.',
    githubLink: 'https://github.com/damianphim/accesspilot',
    tags: ['VS Code API', 'axe-core', 'React', 'OpenAI API', 'esbuild'],
  },
  {
    title: 'Decoder-Only Transformer',
    description:
      'Implemented causal multi-head attention and decoder blocks from scratch using PyTorch tensor operations. Trained a character-level language model from random weights and measured prediction loss on held-out text.',
    tags: ['Python', 'PyTorch', 'Scientific computing'],
  },
  {
    title: 'Inclusify',
    githubLink: 'https://github.com/damianphim/bias-mirror',
    description:
      'Full-stack browser extension that identifies and analyzes linguistic bias in academic documents, suggesting inclusive alternatives.',
    tags: ['OpenAI API', 'Supabase', 'JavaScript'],
  },
];

const Projects = () => {
  return (
    <ProjectsSection>
      <SectionTitle>Projects</SectionTitle>
    <ProjectsContainer>
      {projects.map((project, index) => (
        <ProjectCard key={index}>
          <ProjectTitle>{project.title}</ProjectTitle>
          <ProjectDescription>{project.description}</ProjectDescription>
          <TagsContainer>
            {project.tags.map((tag, i) => (
              <Tag key={i}>{tag}</Tag>
            ))}
          </TagsContainer>
          {project.liveLink && (
            <ProjectLink href={project.liveLink} target="_blank" rel="noopener noreferrer">
              Live Demo ↗
            </ProjectLink>
          )}
          {project.githubLink && (
            <ProjectLink href={project.githubLink} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </ProjectLink>
          )}
        </ProjectCard>
      ))}
    </ProjectsContainer>
    </ProjectsSection>
  );
};

export default Projects;