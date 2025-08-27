'use client'

import { motion } from 'motion/react'
import { useMemo } from 'react'
import { Button } from './ui/button'
import { MessageCircle, Clock, Globe, Zap, Bot, ArrowRight, Play, Database, Calendar, FileSpreadsheet, BrainCircuit } from 'lucide-react'

const features = [
  {
    icon: Clock,
    title: 'Atención 24/7',
    description: 'Responde a tus clientes las 24 horas del día, todos los días del año',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: MessageCircle,
    title: 'Integración WhatsApp',
    description: 'Compatible con WhatsApp Business y sitios web',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Globe,
    title: 'Multirubro',
    description: 'Adaptable a restaurantes, hoteles, retail y servicios',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Zap,
    title: 'Respuestas Inteligentes',
    description: 'IA avanzada para conversaciones naturales y efectivas',
    color: 'from-orange-500 to-red-500'
  }
]

export default function UCOBot() {
  const scrollToContact = () => {
    const element = document.querySelector('#contacto')
    if (element) {
      const offset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  const openDemo = () => {
    // This would open a chat demo
    window.open('https://demo.ucobot.com', '_blank')
  }

  return (
    <section id="uco-bot" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Bot Illustration */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative max-w-md mx-auto">
              {/* Main Bot Circle Structure (static rings) */}
              <div className="w-80 h-80 mx-auto relative">
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 blur-2xl"
                  animate={{ opacity: [0.35, 0.55, 0.35] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute inset-4 rounded-full border border-cyan-400/25"
                  animate={{ opacity: [0.4, 0.6, 0.4] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute inset-8 rounded-full border border-blue-400/15"
                  animate={{ opacity: [0.25, 0.45, 0.25] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* Bot Avatar (pulse instead of rotation) */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="w-32 h-32 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg relative backdrop-blur-sm"
                    animate={{
                      scale: [1, 1.04, 1],
                      rotate: [0, 2, -2, 0],
                      boxShadow: [
                        '0 0 25px rgba(6,182,212,0.35)',
                        '0 0 45px rgba(59,130,246,0.55)',
                        '0 0 25px rgba(6,182,212,0.35)'
                      ]
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Bot className="w-16 h-16 text-white" />
                    {/* Eyes Animation */}
                    <div className="absolute top-8 left-10 w-3 h-3 bg-cyan-200 rounded-full animate-pulse" />
                    <div className="absolute top-8 right-10 w-3 h-3 bg-cyan-200 rounded-full animate-pulse" />
                  </motion.div>
                </div>

                {/* Orbiting Capability Icons (randomized vibrant solid colors) */}
                {useMemo(() => {
                  const palette = ['#3b82f6','#ef4444','#f59e0b','#10b981','#8b5cf6','#ec4899','#14b8a6','#6366f1']
                  const iconDefs = [
                    { Icon: MessageCircle, label: 'Mensajes' },
                    { Icon: Database, label: 'Datos' },
                    { Icon: BrainCircuit, label: 'IA' },
                    { Icon: Calendar, label: 'Calendario' },
                    { Icon: FileSpreadsheet, label: 'Sheets' },
                    { Icon: MessageCircle, label: 'Chat' },
                  ].map((d,i)=>({...d,color:palette[i%palette.length]}))
                  // Definimos radios fijos escalonados (sin solaparse)
                  const radii = [130,155,180,205,230,255]
                  const sizeBase = 34
                  const duration = 22 // velocidad uniforme
                  return iconDefs.map((d,i)=>{
                    const radius = radii[i % radii.length]
                    const size = sizeBase - (i%3)*2 // ligeras variaciones
                    const startAngle = (360/iconDefs.length)*i // ángulos equidistantes
                    return (
                      <motion.div
                        key={`orbit-${d.label}-${i}`}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                        style={{width:0,height:0}}
                        initial={{rotate:startAngle}}
                        animate={{rotate:startAngle+360}}
                        transition={{duration,repeat:Infinity,ease:'linear'}}
                        aria-label={d.label}
                      >
                        <div
                          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                          style={{
                            top:0,
                            left:radius,
                            width:size,
                            height:size,
                            backgroundColor:d.color,
                            boxShadow:`0 0 8px ${d.color}aa, 0 0 18px ${d.color}66`,
                            border:`1px solid ${d.color}bb`
                          }}
                          title={d.label}
                        >
                          <d.Icon className="w-4 h-4 text-white" />
                        </div>
                      </motion.div>
                    )
                  })
                }, [])}
                {/* end orbit icons */}
              </div>

              {/* Floating Messages */}
              {/* Floating Messages (expanded set) */}
              {useMemo(()=>{
                const base=[
                  {id:1,text:'¡Hola! ¿En qué puedo ayudarte?',angle:-90,radius:215,float:14,delay:0.3,style:'bg-white/10 border border-white/20'},
                  {id:2,text:'Mesa para 4 personas disponible',angle:30,radius:195,float:-12,delay:0.9,style:'bg-cyan-600/80'},
                  {id:3,text:'Reserva confirmada',angle:210,radius:195,float:10,delay:1.5,style:'bg-emerald-600/80'},
                ]
                return base.map(m=>{
                  const rad=(m.angle*Math.PI)/180
                  const x=160+Math.cos(rad)*m.radius
                  const y=160+Math.sin(rad)*m.radius
                  return (
                    <motion.div
                      key={`msg-${m.id}`}
                      className={`absolute backdrop-blur-md rounded-lg px-3 py-2 max-w-44 shadow-lg text-[11px] sm:text-xs md:text-sm ${m.style}`}
                      style={{left:x,top:y,transform:'translate(-50%, -50%)'}}
                      initial={{opacity:0,scale:0.65,y:6}}
                      whileInView={{opacity:1,scale:1,y:0}}
                      viewport={{once:false,amount:0.2}}
                      animate={{y:[0,m.float,0]}}
                      transition={{duration:5+(m.id%3),repeat:Infinity,ease:'easeInOut',delay:m.delay}}
                    >
                      <p className="text-white leading-snug">{m.text}</p>
                    </motion.div>
                  )
                })
              },[])}
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Bot className="w-4 h-4 text-cyan-400" />
              <span className="text-gray-300 text-sm">Inteligencia Artificial</span>
            </motion.div>

            <h2 className="text-4xl md:text-5xl mb-6 tracking-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                UCO Bot
              </span>
              <br />
              <span className="text-white">Asistente Inteligente</span>
            </h2>

            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Automatiza la atención al cliente con IA conversacional avanzada. 
              Responde consultas, gestiona reservas y aumenta las ventas 24/7.
            </p>

            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 group"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg text-white mb-1 group-hover:text-cyan-300 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <Button 
                onClick={openDemo}
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                Probar Demo
              </Button>
              
              <Button 
                onClick={scrollToContact}
                variant="outline"
                size="lg"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 px-8 py-4 rounded-lg transition-all duration-300 group"
              >
                Más Información
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}