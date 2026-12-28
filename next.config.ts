import type {NextConfig} from 'next'
const nextConfig:NextConfig={
  async redirects(){
    // Retired career resources have no one-to-one replacement. Use temporary redirects.
    return ['/track-a','/track-b','/challenge','/resources','/products/:path*'].map(source=>({source,destination:'/insights',permanent:false}))
  }
}
export default nextConfig
