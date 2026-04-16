START:  PRINT "Introduzca un numero: "     ; Imprime un mensaje en la consola
        IN R0                              ; Lee un valor del teclado y lo almacena en R0
        PRINT "Introduzca otro numero: "   ; Imprime otro mensaje en la consola
        IN R1                              ; Lee otro valor del teclado y lo almacena en R1
        ADD R2, R0, R1                     ; Suma R0 y R1, almacena el resultado en R2
        PRINT "El resultado es: "          ; Imprime un mensaje en la consola
        OUT R2                             ; Escribe el valor de R2 en la consola
        PRINT "\n"                         ; Escribe un salto de linea
        HALT                               ; Detiene el programa