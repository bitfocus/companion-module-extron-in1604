# Extron IN1604

Switches the input of Extron IN1604, IN1606 and IN1608 scalers over Telnet (port 23).

## Setup

Enter the address of the switcher. If the switcher has a password, enter the administrator or user password as well.
The user password is enough to switch inputs.
On the IN1606 and IN1608, the factory password is the serial number of the unit.

## Action

**Switch input** selects input 1 to 8. The IN1604 only has inputs 1 to 4.
The number can come from a variable: switch the option to an expression, for example `$(custom:input)`.

## Feedback and variable

**Input is selected** is active while the switcher shows that input. The variable `input` has the number of the selected input.
Both also follow changes made on the switcher itself.

There are ready-made buttons for each input.
