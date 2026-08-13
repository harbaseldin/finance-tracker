from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel

from database import get_db
from models import Transaction

from datetime import date

router = APIRouter(tags=["Transactions"])


class TransactionCreate(BaseModel):
    description: str
    amount: float
    category: str
    date: date


@router.post("/transactions")
def create_transaction(transaction: TransactionCreate, db: Session = Depends(get_db)):
    new_txn = Transaction(
        description=transaction.description,
        amount=transaction.amount,
        category=transaction.category,
        date=transaction.date
    )

    db.add(new_txn)
    db.commit()
    db.refresh(new_txn)
    return new_txn


@router.get("/transactions")
def get_transactions(db: Session = Depends(get_db)):
    return db.query(Transaction).all()


@router.delete("/transactions/{id}")
def delete_transaction(id: int, db: Session = Depends(get_db)):
    txn = db.query(Transaction).filter(Transaction.id == id).first()

    if txn is None:
        return {"error": "Transaction not found"}

    db.delete(txn)
    db.commit()
    return {"message": "Deleted"}

@router.put("/transactions/{id}")
def update_transaction(
    id: int,
    transaction: TransactionCreate,
    db: Session = Depends(get_db)
):
    txn = db.query(Transaction).filter(Transaction.id == id).first()

    if txn is None:
        return {"error": "Transaction not found"}

    txn.description = transaction.description
    txn.amount = transaction.amount
    txn.category = transaction.category
    txn.date = transaction.date

    db.commit()
    db.refresh(txn)

    return txn