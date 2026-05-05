import 'dotenv/config'
import { PrismaClient } from ".prisma/client"
import { PrismaMariaDb } from "@prisma/adapter-mariadb"

const adapter = new PrismaMariaDb(process.env.DATABASE_URL!)
const prisma = new PrismaClient({ adapter })

async function main() {
  // Limpiar
  await prisma.post.deleteMany()
  await prisma.board.deleteMany()
  await prisma.user.deleteMany()

  // Usuarios
  const alberto = await prisma.user.create({
    data: { username: "alberto", password: "alberto" },
  })
  const maria = await prisma.user.create({
    data: { username: "maria", password: "maria" },
  })
  const carlos = await prisma.user.create({
    data: { username: "carlos", password: "carlos" },
  })

  // Boards
  const tecnologia = await prisma.board.create({ data: { nombre: "Tecnología", slug: "tecnologia" } })
  const deportes = await prisma.board.create({ data: { nombre: "Deportes", slug: "deportes" } })
  const musica = await prisma.board.create({ data: { nombre: "Música", slug: "musica" } })
  const random = await prisma.board.create({ data: { nombre: "Random", slug: "random" } })

  // Posts
  await prisma.post.createMany({
    data: [
      // Tecnología
      {
        titulo: "La IA ya supera a los médicos en diagnóstico 😡",
        contenido: "Un nuevo estudio demuestra que los modelos de lenguaje detectan enfermedades raras con mayor precisión que especialistas. ¿Deberíamos preocuparnos o celebrarlo?",
        imagen: "https://res.cloudinary.com/drvghzp9n/image/upload/v1763610592/samples/smile.jpg",
        autorId: alberto.id,
        boardId: tecnologia.id,
      },
      {
        titulo: "Next.js 15 cambió todo lo que sabía 😢",
        contenido: "Después de migrar tres proyectos al App Router me doy cuenta que el paradigma de server components es un before/after real. El fetch con caché integrado es brutal.",
        imagen: "https://res.cloudinary.com/drvghzp9n/image/upload/v1763610602/main-sample.png",
        autorId: maria.id,
        boardId: tecnologia.id,
      },
      {
        titulo: "Docker en Windows sigue siendo una pesadilla 😂",
        contenido: "Llevo 3 horas intentando levantar un contenedor en la PC de la escuela. read-only file system, permisos, WSL2... alguien que me diga que no soy el único.",
        imagen: null,
        autorId: carlos.id,
        boardId: tecnologia.id,
      },
      // Deportes
      {
        titulo: "La mujer en el fútbol ya no es novedad, es realidad 😍",
        contenido: "Los estadios se llenan, las audiencias rompen récords. El fútbol femenil está en su mejor momento histórico y todavía hay gente que lo duda.",
        imagen: "https://res.cloudinary.com/drvghzp9n/image/upload/v1763610596/samples/woman-on-a-football-field.jpg",
        autorId: maria.id,
        boardId: deportes.id,
      },
      {
        titulo: "El mejor paisaje para correr en montaña 😍",
        contenido: "Si no has corrido entre montañas no has vivido. La adrenalina, el aire, el silencio. Comparto mi ruta favorita de trail running en Oaxaca.",
        imagen: "https://res.cloudinary.com/drvghzp9n/image/upload/v1763610585/samples/landscapes/nature-mountains.jpg",
        autorId: alberto.id,
        boardId: deportes.id,
      },
      {
        titulo: "Los globos de colores también son deporte mental 😂",
        contenido: "Organizar una carrera de globos aerostáticos requiere más estrategia de la que crees. Vientos, altitud, timing. Es ajedrez en el aire.",
        imagen: "https://res.cloudinary.com/drvghzp9n/image/upload/v1763610592/samples/balloons.jpg",
        autorId: carlos.id,
        boardId: deportes.id,
      },
      // Música
      {
        titulo: "El café y la música son lo mismo 😍",
        contenido: "Ambos te despiertan, ambos tienen notas, ambos saben mejor solos a las 2am. No es coincidencia.",
        imagen: "https://res.cloudinary.com/drvghzp9n/image/upload/v1763610595/samples/coffee.jpg",
        autorId: maria.id,
        boardId: musica.id,
      },
      {
        titulo: "El postre perfecto para escuchar jazz 😢",
        contenido: "Hay algo en el jazz que combina perfecto con un buen postre. Quizás es el tempo, quizás es la improvisación. O quizás simplemente tengo hambre.",
        imagen: "https://res.cloudinary.com/drvghzp9n/image/upload/v1763610596/samples/dessert-on-a-plate.jpg",
        autorId: alberto.id,
        boardId: musica.id,
      },
      {
        titulo: "La escalera mecánica y el lo-fi 😂",
        contenido: "Hay una estética muy específica en escuchar lo-fi mientras subes una escalera mecánica en el metro. Te sientes protagonista de algo.",
        imagen: "https://res.cloudinary.com/drvghzp9n/image/upload/v1763610594/samples/man-on-a-escalator.jpg",
        autorId: carlos.id,
        boardId: musica.id,
      },
      // Random
      {
        titulo: "La calle y sus personajes 😡",
        contenido: "Salí a caminar sin destino y terminé fotografiando mentalmente a cada persona que pasaba. La ciudad es el mejor reality show que existe.",
        imagen: "https://res.cloudinary.com/drvghzp9n/image/upload/v1763610594/samples/man-on-a-street.jpg",
        autorId: carlos.id,
        boardId: random.id,
      },
      {
        titulo: "Una taza de té y nada más 😢",
        contenido: "A veces la vida solo necesita una taza caliente, silencio, y no tener que responder mensajes. Hoy fue ese día.",
        imagen: "https://res.cloudinary.com/drvghzp9n/image/upload/v1763610596/samples/cup-on-a-table.jpg",
        autorId: maria.id,
        boardId: random.id,
      },
      {
        titulo: "Cara de lunes 😂",
        contenido: "Esta foto me representa espiritualmente cada inicio de semana. No hay más que decir.",
        imagen: "https://res.cloudinary.com/drvghzp9n/image/upload/v1763610597/samples/upscale-face-1.jpg",
        autorId: alberto.id,
        boardId: random.id,
      },
    ],
  })

  console.log("Seed completado ✓")
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())