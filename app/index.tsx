import { useAppStore } from '@/store/useAppStore';
import { Redirect } from 'expo-router';

export default function Index() {
  const user = useAppStore((state) => state.user);

  if (!user) {
    return <Redirect href="./auth" />;
  }

  return <Redirect href="/question" />;
}