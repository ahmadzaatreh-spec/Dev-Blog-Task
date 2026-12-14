import type { ComponentPropsWithoutRef } from 'react';
export default function Button({ type = 'button', ...props }: ComponentPropsWithoutRef<'button'>) {
  return <button type={type} {...props} />;
}
