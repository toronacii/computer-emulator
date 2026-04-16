START:  MOV R0, #5        ; Mueve el valor 5 al registro R0
        MOV R1, #3        ; Mueve el valor 3 al registro R1
        ADD R2, R0, R1    ; Suma R0 y R1, almacena el resultado en R2
        STORE R2, MEM0    ; Almacena el valor de R2 en la dirección MEM0
        MOV R3, #10       ; Mueve el valor 10 al registro R3
        SUB R4, R3, R1    ; Resta R1 de R3, almacena el resultado en R4
        STORE R4, MEM1    ; Almacena el valor de R4 en la dirección MEM1
        LOAD R5, MEM0     ; Carga el valor de MEM0 en el registro R5
        MUL R6, R5, R1    ; Multiplica R5 y R1, almacena el resultado en R6
        STORE R6, MEM2    ; Almacena el valor de R6 en la dirección MEM2
        DIV R7, R6, R0    ; Divide R6 por R0, almacena el resultado en R7
        STORE R7, MEM3    ; Almacena el valor de R7 en la dirección MEM3
        CMP R0, R0        ; Compara R0 y R1
        JZ END            ; Salta a END si R0 es igual a R1
        MOV R8, #1        ; Mueve el valor 1 al registro R8
        JMP CONTINUE      ; Salta a CONTINUE
END:    MOV R8, #0        ; Mueve el valor 0 al registro R8
CONTINUE:
        AND R9, R0, R1    ; Realiza una operación AND entre R0 y R1, almacena el resultado en R9
        OR R10, R0, R1    ; Realiza una operación OR entre R0 y R1, almacena el resultado en R10
        XOR R11, R0, R1   ; Realiza una operación XOR entre R0 y R1, almacena el resultado en R11
        HALT              ; Detiene el programa