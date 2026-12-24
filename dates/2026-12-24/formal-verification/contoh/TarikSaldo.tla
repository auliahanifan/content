---- MODULE TarikSaldo ----
EXTENDS Integers
CONSTANT Penarikan

(* --algorithm TarikSaldo
variables saldo = 100;

process p \in Penarikan
begin
  Cek:
    if saldo >= 100 then
  Kurangi:
      saldo := saldo - 100;
    end if;
end process;
end algorithm; *)

\* BEGIN TRANSLATION
VARIABLES pc, saldo

vars == << pc, saldo >>

ProcSet == (Penarikan)

Init == (* Global variables *)
        /\ saldo = 100
        /\ pc = [self \in ProcSet |-> "Cek"]

Cek(self) == /\ pc[self] = "Cek"
             /\ IF saldo >= 100
                   THEN /\ pc' = [pc EXCEPT ![self] = "Kurangi"]
                   ELSE /\ pc' = [pc EXCEPT ![self] = "Done"]
             /\ saldo' = saldo

Kurangi(self) == /\ pc[self] = "Kurangi"
                 /\ saldo' = saldo - 100
                 /\ pc' = [pc EXCEPT ![self] = "Done"]

p(self) == Cek(self) \/ Kurangi(self)

(* Allow infinite stuttering to prevent deadlock on termination. *)
Terminating == /\ \A self \in ProcSet: pc[self] = "Done"
               /\ UNCHANGED vars

Next == (\E self \in Penarikan: p(self))
           \/ Terminating

Spec == Init /\ [][Next]_vars

Termination == <>(\A self \in ProcSet: pc[self] = "Done")

\* END TRANSLATION

SaldoAman == saldo >= 0
====
