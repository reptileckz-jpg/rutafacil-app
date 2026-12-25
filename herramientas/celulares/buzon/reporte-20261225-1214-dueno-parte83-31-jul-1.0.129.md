# Reporte del DUEÑO · parte 83 · sábado 31 de julio simulado · 1.0.129 · día de pago y fin de mes

## 1. Fallas, de la más grave a la menos grave

1. **Estadísticas y Cuadre no dan los mismos abonos de julio.**
   - Pasos: Más > Estadísticas > "Todo junto" > Mes > jul 2027, y Más > Cuadre > julio.
   - Pasó: Estadísticas dice "abonos cobrados $624"; el Cuadre, $854. Faltan justo los $230 que entraron al banco (`abB`). Captura 1896.
2. **Los gastos fijos del mes salen incompletos.** Dice "Gastos fijos de 24 días −$2,308". Usa los días con registro (`rows.length`), no los 31 del mes; serían unos $2,981. La meta del mes hace lo mismo.
3. **Dos pérdidas distintas para julio, sin explicación:** Cuadre −$20,009.61 y Estadísticas −$22,975. La diferencia son $2,308 de gastos fijos y $657 de sueldos y desgaste contados de otra forma.
4. **"Compras (fruta) $32,979" es el costo de lo vendido, no lo que se compró.** El nombre confunde.
5. **El recibo de pago del dueño (el que se manda) no dice lo que queda debiendo.** Captura 1899.
   - El total sale en $0, pero no aparecen los $500.78 pendientes. La ventana de pago y el celular del chofer sí los dicen.
   - Un renglón sale pegado y cortado: "Comisión$10 por caja y $1 por kilo cobra".
   - "Comisión que faltó de la semana pasada $10" va después del total y no se suma, porque ya está dentro de los $164.04.
   - Todo sale como "Faltantes de efectivo", aunque una parte es fruta mala.
6. **"Pagarle ahora" no paga.** Abre la ficha completa del empleado y el botón de pagar queda tres pantallas más abajo. Captura 1897.
7. **Recibo en el celular del chofer:** la lista de descuentos no trae el renglón de $1,189.82 de la semana pasada y sí trae uno de $0.
8. **Confuso:** la meta dice "-459% de ganancia", y al entrar a Estadísticas la lista de meses estaba en enero.

`ultimaFalla`: no hubo en ninguna.

## 2. Arreglado y comprobado (bloque 101, punto 2)

- **Día de pago en $0.** Ahora dice "no recibe dinero: ganó $1,814.04 y se le descuentan $2,314.82. Quedan $500.78 por descontarle". El chofer ve lo mismo en su celular.
- **Lo que queda debiendo** ya dice "Lo que faltó descontar de la semana al sábado, 31 de julio".

## 3. Lo que cuadró

- Cierre del chofer: $900, 2 llenas y 2 vacías.
- Nómina: $4,200. Caja de $14,947.93 a $10,747.93.
- Julio: los 31 días suman lo mismo que el mes en el Cuadre: $40,640 vendidos, $41,281 recibidos y $2,243.16 de merma. Estadísticas da las mismas ventas y merma.
- Actualizar de la 1.0.128 a la 1.0.129 no cambió ningún número.
