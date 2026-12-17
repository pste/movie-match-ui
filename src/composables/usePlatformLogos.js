import crunchyrollLogo from '@/assets/platforms/crunchyroll.webp';
import disneyplusLogo from '@/assets/platforms/disneyplus.webp';
import hbomaxLogo from '@/assets/platforms/hbomax.webp';
import netflixLogo from '@/assets/platforms/netflix.webp';
import primevideoLogo from '@/assets/platforms/primevideo.webp';

// I loghi nostri, gia' 5:2, per nome (lo stesso della tabella sources): quelli
// di IMDb sono 16:9 e ritagliati vengono male. Per una piattaforma senza logo
// qui si usa quello di IMDb (logo_url), se c'e'.
const LOCAL_LOGOS = {
    'Netflix': netflixLogo,
    'Disney+': disneyplusLogo,
    'Prime Video': primevideoLogo,
    'Crunchyroll': crunchyrollLogo,
    'HBO Max': hbomaxLogo,
};

export default function usePlatformLogos() {
    function logoUrl(platform) {
        return LOCAL_LOGOS[platform.name] ?? platform.logo_url;
    }

    return { logoUrl };
}
