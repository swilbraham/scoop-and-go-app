import { Redirect } from 'expo-router';
import { useAuthStore } from '../src/stores/authStore';
import LoadingSpinner from '../src/components/ui/LoadingSpinner';

export default function Index() {
  const { isAuthenticated, role, isLoading } = useAuthStore();

  if (isLoading) {
    return <LoadingSpinner fullScreen message="Loading..." />;
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/welcome" />;
  }

  if (role === 'staff' || role === 'admin') {
    return <Redirect href="/(staff)/schedule" />;
  }

  return <Redirect href="/(customer)/home" />;
}
