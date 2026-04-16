START:  
  PRINTLN "Introduzca una operación: "
  PRINTLN "  SUM: 1"
  PRINTLN "  SUB: 2"
  PRINTLN "  MUL: 3"
  PRINTLN "  DIV: 4"
  PRINTLN "  EXIT: 0"
  
  IN R0

  ; Verifica si el usuario eligió salir
  CMP R0, #0
  JZ EXIT

  ; Si el número no es válido, regresa a START sin imprimir el mensaje de opciones
  CMP R0, #1
  JZ INPUT_NUMBERS

  CMP R0, #2
  JZ INPUT_NUMBERS

  CMP R0, #3
  JZ INPUT_NUMBERS

  CMP R0, #4
  JZ INPUT_NUMBERS

  ; Si no es ninguna de las opciones válidas, imprimir el mensaje de error y volver al inicio
  PRINTLN "Opción no válida. Intente de nuevo."
  JMP START

INPUT_NUMBERS:
  PRINT "Introduzca el primer numero: "
  IN R1

  PRINT "Introduzca el segundo numero: "
  IN R2

  CMP R0, #1
  JZ ADD

  CMP R0, #2
  JZ SUB

  CMP R0, #3
  JZ MUL

  CMP R0, #4
  JZ DIV

ADD:
  ADD R0, R1, R2
  JZ RESULT

SUB:
  SUB R0, R1, R2
  JZ RESULT

MUL:
  MUL R0, R1, R2
  JZ RESULT

DIV:
  DIV R0, R1, R2
  JZ RESULT


RESULT:
  PRINT "El resultado es: "                                                                                   
  OUT R0
  PRINT "\n"                                                  
  JMP START  

EXIT:  
    PRINTLN "Saliendo del programa..."                          
    HALT
