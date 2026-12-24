// All values below are made up.
export default async () => {
  console.log('demo-edge-record marker=EDGEDEMO-5b2d8e4a')
  return new Response('ok')
}

export const config = { path: '/edge' }
