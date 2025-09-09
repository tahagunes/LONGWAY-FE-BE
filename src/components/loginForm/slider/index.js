import { useRef } from 'react';
import Autoplay from 'embla-carousel-autoplay';
import { Center, Image, Space, Text } from "@mantine/core";
import { Carousel } from '@mantine/carousel';
import Slider1 from '../../../assets/sehir-ici-nakliye-min.jpg';
import Slider2 from "../../../assets/home2.jpg";
import Slider3 from "../../../assets/home3.jpeg";
import Slider4 from "../../../assets/home3.png";

const assets = [
    {
        src: Slider1,
        title: "Longway Nedir?",
        text: "Kargo ücretleri fazla mı geliyor?",
        sunText: "Longway, kargo ücretleri konusunda bir çözüm sunan bir hizmettir. Longway, uygun fiyatlarla ve etkili bir şekilde kargo gönderimini sağlayarak kullanıcılara maliyet avantajı sunabilir. Eğer kargo ücretleri konusunda sorun yaşıyorsanız, Longway'in sizin için ideal bir çözüm olduğunu değerlendirebilirsiniz.",
        id: 1,
    },
    {
        src: Slider2,
        title: "Şehirlerarası yolculuk mu yapıyorsunuz?",
        text: "Şehirlerarası yolculuklarınızın maliyetini mi azaltmak istiyorsunuz?",
        sunText: "Eğer aracınız varsa, yolculuklarınızı daha ekonomik hale getirebileceğiniz harika bir fırsat var! Sürücülerin, yol üstünde teslim edilecek yükleri taşıyabilecekleri bir platform olan 'Longway' işinize yarayacaktır. Bu platform, aracınızın boş kapasitesini kullanarak yol üstünde teslimatları gerçekleştirmenizi sağlayarak hem sizin kazanç sağlamanıza hem de diğer şehirlerarası gönderim ihtiyaçları olan kişilere hizmet etmenize olanak tanır. Daha fazla bilgi için Longway'e göz atabilir ve aracınızın potansiyelini daha etkin bir şekilde kullanabilirsiniz.",
        id: 2,
    },
    {
        src: Slider3,
        title: "Üretim mi yapıyorsunuz?",
        text: "Ürünlerinizi göndermek için daha hızlı bir çözüm mü arıyorsunuz?",
        sunText: "Bizi tercih ederek ücretsiz bir şekilde lojistik süreçlerinizi daha etkili bir şekilde yönetebilir, gönderilerinizi hızlandırabilir ve finans yönetiminizi daha verimli bir hale getirebilirsiniz. Hemen kaydolun ve işlerinizi daha akıcı bir şekilde yönetmeye başlayın!",
        id: 3,
    },
    {
        src: Slider4,
        title: "Lojistik şirketiniz mi var?",
        text: "Araçlarınız boş mu bekliyor",
        sunText: "Artık araçlarınızın boş durmasına gerek yok! Platformumuz, lojistik şirketlerine hızlıca yük bulma imkanı sunarak araçlarınızın kapasitesini en iyi şekilde değerlendirmenizi sağlar. Boş zamanlarınızı daha verimli kullanmak ve işlerinizi hızlandırmak için hemen platformumuza katılın. Yüklerinizi bulun, işinizi büyütün ve hareketli bir lojistik ağına katılın!",
        id: 4,
    },
];


export default function Slider() {
    const autoplay = useRef(Autoplay({ delay: 2000 }));
    return (
        <Carousel
            sx={{ maxWidth: 600 }}
            withIndicators
            height={700}
            mx="auto"
            loop
            plugins={[autoplay.current]}
            onMouseEnter={autoplay.current.stop}
            onMouseLeave={autoplay.current.reset}
            styles={{
                indicator: {
                    width: 5,
                    backgroundColor: "black",
                    height: 4,
                    transition: "width 250ms ease",

                    "&[data-active]": {
                        width: 20,
                    },
                },
            }}
        >
            {assets.map((item) => {
                return (
                    <Carousel.Slide key={item.id}>
                        <Image src={item.src} />
                        <Center>
                            <div style={{marginTop:50}}>
                                <Text size="lg" weight={"bold"}>
                                    {item.title}
                                </Text>
                                <Space h="xs" />
                                <Text size="sm" c="dimmed" weight={"normal"}>
                                    {item.text}
                                </Text>
                                <Text size="xs" c="dimmed" weight={"normal"}>
                                    {item.sunText}
                                </Text>
                            </div>
                        </Center>
                    </Carousel.Slide>
                );
            })}
        </Carousel>
    );
}