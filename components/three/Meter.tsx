import { useEffect, useRef } from "react";
import * as THREE from 'three';

const MeterVisualization = ({value = 50, impact = "neutral"}: {value?: number; impact?: string}) => {
    const mountRef = useRef<HTMLDivElement>(null);
    const sceneRef = useRef<any>(null);

    useEffect(() => {
        if (!mountRef.current) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, 300 / 200, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

        renderer.setSize(300, 200);
        renderer.setClearColor(0x000000, 0); 
        mountRef.current.appendChild(renderer.domElement);

        const meterGeometry = new THREE.BoxGeometry(4, 0.3, 0.3);
        const bgGeometry = new THREE.BoxGeometry(4.2, 0.4, 0.2);

        const bgMaterial = new THREE.MeshBasicMaterial({ color: 0x334155 });
        const bg = new THREE.Mesh(bgGeometry, bgMaterial);
        scene.add(bg);

        const color = impact === 'positive' ? 0x10b981 : impact === 'negative' ? 0xef4444 : 0x3b82f6;
        const meterMaterial = new THREE.MeshBasicMaterial({ color });
        const meter = new THREE.Mesh(meterGeometry, meterMaterial);

        const normalizedValue = (value / 100) * 4 - 2;
        meter.position.x = normalizedValue;
        meter.scale.x = value / 100;
        scene.add(meter)

        const npcGeometry = new THREE.SphereGeometry(0.4, 16, 16);
        const npcMaterial = new THREE.MeshBasicMaterial({color});
        const npc = new THREE.Mesh(npcGeometry, npcMaterial);
        npc.position.set(normalizedValue + 1, 1, 0)
        scene.add(npc);

        camera.position.z = 5;

        sceneRef.current = {scene, camera, renderer, meter, npc, targetX:normalizedValue};

        const animate = () => {
            requestAnimationFrame(animate);

            if(sceneRef.current) {
                const {meter, npc, targetX} = sceneRef.current;
                meter.position.x += (targetX - meter.position.x) * 0.05;
                npc.position.x = meter.position.x + 1;
                npc.rotation.y += 0.02;
            }

            renderer.render(scene, camera);
        }
        animate();

        return () =>{
            mountRef.current?.removeChild(renderer.domElement);
            renderer.dispose();
        };
        
        },[value, impact]);
    return <div ref={mountRef} className="flex justify-center items-center"/>;
}
export default MeterVisualization