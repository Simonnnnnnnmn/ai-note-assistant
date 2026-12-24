def chunk_document(
        document: str,
        chunk_size: int = 100,
        overlap: int = 20
) -> list[str]:
    if (overlap > chunk_size):
        raise ValueError(
            f"""Chunk size {chunk_size} cannot be less than overlap {overlap}"""
        )
    
    result = []
    words = document.split()

    for start in range(0, len(words), chunk_size - overlap):
        end = start + chunk_size
        slicing = words[start:end]
        result.append(" ".join(slicing))
        if (end >= len(words)):
            break

    return result

