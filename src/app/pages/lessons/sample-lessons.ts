import type { LessonSummary } from '../../common-ui/lesson-card/lesson-card';

export const sampleLessons: readonly (LessonSummary & { introduction: string })[] = [
  {
    id: 'kubernetes-basics',
    icon: 'cluster',
    title: 'Kubernetes basics',
    description: 'Learn what Kubernetes does and how control plane and worker nodes work together.',
    level: 'Beginner',
    durationMinutes: 15,
    introduction: 'The control plane manages the cluster and schedules workloads. Worker nodes run those workloads. As you read a cluster diagram, trace how a workload request moves from the API server to a worker node.',
  },
  {
    id: 'pods',
    icon: 'pod',
    title: 'Working with Pods',
    description: 'Create a Pod, inspect its status, and read container logs with kubectl.',
    level: 'Beginner',
    durationMinutes: 20,
    introduction: 'A Pod groups one or more containers that share a network and can share storage. On a practice cluster, use kubectl get pods to see the Pods in your current namespace.',
  },
  {
    id: 'deployments',
    icon: 'deployment',
    title: 'Managing Deployments',
    description: 'Scale a Deployment and practice rolling out and rolling back an update.',
    level: 'Intermediate',
    durationMinutes: 30,
    introduction: 'A Deployment declares how many replicas of a workload should be running. When its Pod template changes, Kubernetes gradually replaces the old Pods with new ones.',
  },
  {
    id: 'services',
    icon: 'service',
    title: 'Connecting Pods with Services',
    description: 'Use labels and selectors to give a set of Pods a stable network endpoint.',
    level: 'Intermediate',
    durationMinutes: 25,
    introduction: 'Pods can change IP addresses as they are replaced. A Service gives clients a stable endpoint and uses a selector to identify the Pods that receive traffic.',
  },
];
