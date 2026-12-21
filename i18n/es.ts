/**
 * Diccionario principal de la aplicación.
 *
 * Para reutilizar la plantilla en otro evento, este es el único archivo que
 * debería ser necesario editar para cambiar los textos visibles.
 */

/**
 * Nombre de la persona protagonista del evento. Se usa en todos los textos de
 * la app: cambiarlo acá alcanza para adaptar la plantilla.
 */
export const EVENT_NAME = "Olivia"

export const messages = {
  locale: "es",

  metadata: {
    title: `La llegada de ${EVENT_NAME}`,
    description:
      `¿Cuándo llegará ${EVENT_NAME}? Elegí tu fecha y sumate a la espera más linda.`,
  },

  calendar: {
    weekdays: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
    today: "Hoy",
    voteCount: (count: number) => `${count} pronóstico(s)`,
    statuses: {
      past: "Esta vez no fue",
      today: "¿Será hoy? 👀",
      future: "Todavía puede ser",
    },
  },

  home: {
    hero: {
      badge: "La gran espera",
      // El título se muestra en dos líneas: la segunda va destacada.
      titleLead: "La llegada de",
      titleAccent: EVENT_NAME,
      description:
        `${EVENT_NAME} puede llegar en cualquier momento y todos tenemos una corazonada. Elegí el día que creés que va a conocer el mundo y veamos quién estuvo más cerca de escuchar primero ese ¡ya viene!`,
      imageAlt: `Imagen de ${EVENT_NAME}`,
    },

    success: {
      title: "¡Tu fecha ya está elegida!",
      description: `Tu corazonada ya tiene lugar en el calendario de ${EVENT_NAME}.`,
    },

    final: {
      titleLead: `${EVENT_NAME} ya ha`,
      titleAccent: "nacido",
      description: (date: string) =>
        `El ${date}, la espera terminó y empezó la aventura más linda. Gracias por acompañar cada día con tanto cariño.`,
      imageAlt: `Ilustración de la llegada de ${EVENT_NAME}`,
      winnersTitle: (count: number) =>
        count === 1 ? "La corazonada ganadora" : "Las corazonadas ganadoras",
      winnersDescription: (count: number) =>
        count === 1
          ? `Acertó el día exacto en que nació ${EVENT_NAME}.`
          : `Acertaron el día exacto en que nació ${EVENT_NAME} y comparten este momento.`,
      winnerBadge: "Acertó",
      participantBadge: "Participó",
      noWinnersTitle: "Esta vez no hubo un acierto exacto",
      noWinnersDescription:
        "Nadie eligió esta fecha, pero cada corazonada hizo más linda la espera.",
      participantsTitle: "Todas las corazonadas",
      participantsDescription:
        `Así quedó el calendario de quienes esperaron la llegada de ${EVENT_NAME}.`,
      emptyParticipantsTitle: "La espera quedó sin pronósticos",
      emptyParticipantsDescription:
        "No hubo participaciones registradas antes del nacimiento.",
    },

    calendar: {
      title: `¿Cuándo llega ${EVENT_NAME}?`,
      description:
        "Cada nombre marca una corazonada. Mirá quién eligió cada día y buscá tu lugar en esta dulce cuenta regresiva.",
      mobileHint: "Deslizá hacia los costados para recorrer todos los días.",
      predictAction: "ELEGIR MI FECHA",
      authHint:
        "Para participar usamos tu cuenta de Google y así sabemos quién está detrás de cada corazonada.",
    },

    predictions: {
      title: "El club de las corazonadas",
      description:
        `Acá están quienes ya eligieron su día para recibir a ${EVENT_NAME}.`,
      emptyTitle: "Todavía nadie se animó",
      emptyDescription:
        "El calendario está esperando su primera corazonada. ¿Será la tuya?",
      emptyAction: "Elegir la primera fecha",
    },

    rules: {
      title: "Las reglas de esta espera",
      description:
        "Poquitas reglas, mucha intuición y permiso para decir yo sabía.",
      items: [
        `Elegí el día exacto en que creés que ${EVENT_NAME} va a llegar al mundo.`,
        "Quien acierte se lleva una vela aromática Belié y, por supuesto, derecho a presumir un poquito.",
        "Podés elegir cualquiera de las fechas que estén habilitadas en el calendario.",
      ],
    },

    footer: {
      createdBy: "Hecho con mucho ♥ por",
    },
  },

  betPage: {
    badge: "Tu corazonada",
    title: `Elegí el día de ${EVENT_NAME}`,
    availableDates: (range: string, min: string, max: string) =>
      `${range}. Podés elegir una fecha entre el ${min} y el ${max}.`,
    noAvailableDates: (range: string) =>
      `${range}. Ya no quedan días disponibles para elegir.`,
    googleIdentity: "Tu identidad, confirmada con Google",
  },

  existingPredictionPage: {
    badge: "Ya elegiste tu día",
    title: "Tu corazonada ya está en el calendario",
    alertTitle: "Ya participás de esta espera",
    alertDescription: (date: string) =>
      `Elegiste el ${date}. Ahora solo queda esperar y ver si ${EVENT_NAME} te da la razón.`,
    calendarAction: "Ver el calendario",
    adminAction: "Panel de administración",
  },

  betForm: {
    errorTitle: "Nos falta un pequeño detalle",
    legend: "Tu corazonada",
    name: {
      label: "Tu nombre",
      placeholder: "Ej: Adrián",
      description:
        "Así sabremos quién eligió ese día cuando aparezcas en el calendario.",
    },
    email: {
      label: "Tu email",
      placeholder: "nombre@familia.com",
      description:
        "Nos ayuda a guardar una sola fecha por persona. No se muestra públicamente.",
    },
    predictionDate: {
      label: "¿Qué día decís vos?",
      availableDescription: (min: string, max: string) =>
        `Elegí una fecha entre el ${min} y el ${max}.`,
      unavailableDescription:
        "Ya no quedan fechas disponibles dentro de este calendario.",
    },
    submit: "Guardar mi corazonada",
    submitting: "Guardando tu fecha...",
    unavailable: "No quedan fechas disponibles",
  },

  admin: {
    page: {
      badge: "Detrás de escena",
      title: "Panel de administración",
      description:
        "Desde acá podés cuidar el calendario y acomodar cualquier detalle de las participaciones.",
      accessHint:
        `Este espacio está reservado para quienes organizan la espera de ${EVENT_NAME}.`,
      homeAction: "Volver al inicio",
      missingAdminsTitle: "Falta definir quién administra",
      missingAdminsDescription:
        "Configurá al menos un email de administrador para habilitar este panel.",
      tooManyAdminsDescription:
        "CALENDAR_ADMIN_EMAILS contiene más de tres emails.",
      invalidAdminsDescription:
        "CALENDAR_ADMIN_EMAILS contiene un email inválido.",
      configureEnvironmentTitle: "Falta una pequeña configuración",
      configureEnvironmentDescription:
        "Definí `CALENDAR_ADMIN_EMAILS` con uno, dos o tres emails separados por comas.",
      loginTitle: "Entrar al panel",
      loginDescription:
        "Ingresá con una cuenta de Google incluida entre las personas administradoras.",
      accessDeniedTitle: "Esta cuenta no tiene acceso",
      accessDeniedDescription: (email: string) =>
        `${email || "Esta cuenta"} inició sesión, pero no tiene permisos de administración.`,
      notAdministratorTitle: "Necesitás otra cuenta",
      notAdministratorDescription:
        "Cerrá sesión e ingresá con un email configurado en CALENDAR_ADMIN_EMAILS.",
      settingsTitle: "Fechas del calendario",
      settingsDescription:
        "Acá definís desde qué día empieza la espera y hasta cuándo se puede elegir.",
      birthSettingsTitle: `Llegada de ${EVENT_NAME}`,
      birthSettingsDescription:
        "Cargá la fecha real, elegí la ilustración y decidí cuándo reemplazar el calendario por la pantalla de ganadores.",
      illustrationTitle: "Ilustración de la pantalla final",
      illustrationDescription:
        "Se muestra junto al anuncio del nacimiento. Si no cargás ninguna, la pantalla final se muestra solo con el texto.",
      imagesTitle: "Fotos de la portada",
      imagesDescription:
        "Hay lugar para tres burbujas en el encabezado y tres polaroids debajo del calendario. Las posiciones sin foto no se muestran en la portada. Podés usar una URL o subir una imagen desde tu dispositivo.",
      statusTitle: "Cómo viene todo",
      statusDescription:
        "Un vistazo rápido al calendario y a las participaciones.",
      betsLabel: "Corazonadas",
      validSessionTitle: "Todo listo para administrar",
      validSessionDescription: (email: string) =>
        `${email} tiene permisos de administración.`,
      logoutAction: "Cerrar sesión",
      editTitle: "Acomodar participaciones",
      editDescription:
        "Podés corregir una fecha, un nombre, un avatar o eliminar una participación si hace falta.",
      emptyTitle: "Todavía no hay corazonadas",
      emptyDescription:
        "Cuando alguien elija su día, aparecerá acá para que puedas revisar sus datos.",
    },

    loginForm: {
      submit: "Continuar con Google",
    },

    settingsForm: {
      startDateLabel: "Primer día del calendario",
      startDateDescription:
        "Desde esta fecha empieza la ventana de posibles llegadas.",
      endDateLabel: "Último día del calendario",
      endDateDescription: "Hasta esta fecha se podrán elegir corazonadas.",
      errorTitle: "No pudimos guardar el calendario",
      successTitle: "Calendario actualizado",
      saveAction: "Guardar fechas",
      savingAction: "Guardando...",
    },

    birthSettingsForm: {
      birthDateLabel: "Fecha real de nacimiento",
      birthDateDescription:
        "Podés guardarla sin publicar la pantalla final todavía.",
      activeLabel: "Mostrar la pantalla de ganadores",
      activeDescription:
        "Al activarla, el inicio anunciará el nacimiento y mostrará los aciertos exactos.",
      errorTitle: "No pudimos guardar el resultado final",
      successTitle: "Resultado final actualizado",
      saveAction: "Guardar resultado final",
      savingAction: "Guardando...",
    },

    imageForm: {
      heroGroup: "Burbujas del encabezado",
      polaroidGroup: "Polaroids inferiores",
      urlLabel: "URL de la foto",
      urlPlaceholder: "https://...",
      urlDescription:
        "Pegá una URL completa. Si también elegís un archivo, usaremos el archivo.",
      fileLabel: "Subir desde el dispositivo",
      fileDescription:
        "JPG, PNG o WebP, hasta 2 MB. Se guarda en la base de datos y se muestra públicamente en el sitio.",
      emptyStatus: "Sin imagen: esta posición no se muestra hasta que cargues una.",
      emptyPreview: "Sin imagen",
      urlStatus: "Usando una imagen desde una URL externa.",
      uploadStatus: (fileName: string) =>
        `Archivo guardado en la base de datos: ${fileName}.`,
      clearLabel: "Quitar esta imagen al guardar",
      errorTitle: "No pudimos guardar las fotos",
      successTitle: "Fotos actualizadas",
      saveAction: "Guardar fotos",
      savingAction: "Guardando fotos...",
      slots: {
        1: {
          label: "Burbuja principal",
          description: "El círculo grande que ocupa el centro.",
        },
        2: {
          label: "Burbuja superior izquierda",
          description: "El círculo pequeño ubicado arriba y a la izquierda.",
        },
        3: {
          label: "Burbuja inferior derecha",
          description: "El círculo pequeño ubicado abajo y a la derecha.",
        },
        4: {
          label: "Polaroid izquierda",
          description: "La primera foto inclinada debajo del calendario.",
        },
        5: {
          label: "Polaroid central",
          description: "La foto del medio debajo del calendario.",
        },
        6: {
          label: "Polaroid derecha",
          description: "La última foto inclinada debajo del calendario.",
        },
        7: {
          label: "Ilustración final",
          description:
            "Acompaña el anuncio del nacimiento. Se muestra completa, sin recortes; funciona mejor con fondo transparente.",
        },
      },
    },

    illustrationForm: {
      group: "Ilustración",
      errorTitle: "No pudimos guardar la ilustración",
      successTitle: "Ilustración actualizada",
      saveAction: "Guardar ilustración",
      savingAction: "Guardando ilustración...",
    },

    predictionForm: {
      deleteConfirmation: (name: string) =>
        `Vas a eliminar la participación de ${name}. Esta acción no se puede deshacer.`,
      registeredEmail: "Email registrado",
      nameLabel: "Nombre",
      nameDescription:
        "Así aparecerá en el calendario y en los listados públicos.",
      dateLabel: "Fecha elegida",
      dateDescription: (min: string, max: string) =>
        `Podés moverla a cualquier día entre el ${min} y el ${max}.`,
      avatarLabel: "URL del avatar",
      avatarPlaceholder: "https://...",
      avatarDescription:
        "Si lo dejás vacío, volveremos a mostrar la inicial del nombre.",
      updateErrorTitle: "No pudimos guardar los cambios",
      updateSuccessTitle: "Cambios guardados",
      saveAction: "Guardar cambios",
      savingAction: "Guardando...",
      deleteErrorTitle: "No pudimos eliminar la participación",
      deleteAction: "Eliminar participación",
      deletingAction: "Eliminando...",
    },
  },

  actions: {
    validation: {
      nameTooShort: "Escribí un nombre de al menos 2 caracteres.",
      nameTooLong: "Probemos con un nombre un poquito más corto.",
      invalidDate: "Elegí una fecha válida.",
      avatarUrlTooLong: "La URL es demasiado larga.",
      invalidAvatarUrl: "Usá una URL completa que empiece con http o https.",
      invalidEmail: "Ingresá un email válido.",
      emailTooLong: "Usá un email más corto.",
    },

    submitBet: {
      authenticationRequired:
        "Tu sesión de Google venció. Volvé al calendario e iniciá sesión otra vez para guardar tu fecha.",
      invalidForm:
        "Hay un pequeño detalle por revisar antes de guardar tu corazonada.",
      noOpenDates:
        "Ya no quedan fechas disponibles para elegir en este calendario.",
      noOpenDatesField: "El calendario ya no tiene días futuros disponibles.",
      dateUnavailable:
        "Esa fecha acaba de quedar fuera de las opciones disponibles.",
      dateOutOfRange: (min: string, max: string) =>
        `Elegí una fecha entre el ${min} y el ${max}.`,
    },

    updatePrediction: {
      saveFailed: "No pudimos guardar los cambios de esta participación.",
      dateOutsideCalendar: `Esa fecha quedó fuera del calendario de ${EVENT_NAME}.`,
      dateOutsideCalendarField: (min: string, max: string) =>
        `Usá una fecha entre el ${min} y el ${max}.`,
      notFound: "Esta participación ya no existe o fue eliminada.",
      success: "La corazonada quedó actualizada.",
    },

    deletePrediction: {
      deleteFailed: "No pudimos eliminar esa participación.",
      notFound: "La participación que querés eliminar ya no existe.",
      success: (name: string) => `Eliminamos la participación de ${name}.`,
    },

    updateCalendar: {
      invalidForm: "Revisá las fechas antes de guardar.",
      invalidRange: "Ese rango de fechas no es válido.",
      endBeforeStart:
        "La fecha final debe ser igual o posterior a la fecha inicial.",
      rangeTooLong: (maxDays: number) =>
        `El calendario puede abarcar hasta ${maxDays} días.`,
      excludesPredictions: (count: number) =>
        `Con este cambio quedarían ${count} participación(es) fuera del calendario. Primero movelas o eliminalas.`,
      success: "Las fechas del calendario quedaron actualizadas.",
    },

    updateBirthSettings: {
      invalidForm: "Revisá la fecha antes de guardar.",
      missingDate:
        "Necesitás cargar la fecha real antes de activar la pantalla de ganadores.",
      missingDateField: `Elegí la fecha en que nació ${EVENT_NAME}.`,
      success: "El resultado final quedó actualizado.",
    },

    updateSiteImages: {
      invalidForm: "Revisá las imágenes marcadas antes de guardar.",
      invalidUrl:
        "Usá una URL completa con http o https, sin usuario ni contraseña.",
      fileTooLarge: "La imagen supera el límite de 2 MB.",
      unsupportedFile: "Elegí una imagen JPG, PNG o WebP.",
      invalidFile:
        "El contenido del archivo no coincide con un formato de imagen permitido.",
      success: "Las imágenes quedaron actualizadas.",
    },
  },
} as const;
