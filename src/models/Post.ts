import mongoose, { Document, Schema } from 'mongoose';

export interface IPost extends Document {
  title: string;
  content: string;
  author: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const PostSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Título é obrigatório'],
      trim: true,
      minlength: [3, 'Título deve ter no mínimo 3 caracteres'],
      maxlength: [200, 'Título deve ter no máximo 200 caracteres'],
    },
    content: {
      type: String,
      required: [true, 'Conteúdo é obrigatório'],
      trim: true,
      minlength: [10, 'Conteúdo deve ter no mínimo 10 caracteres'],
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Autor é obrigatório'],
    },
  },
  {
    timestamps: true,
  }
);

// Índice para melhorar performance nas consultas por autor
PostSchema.index({ author: 1 });

export const Post = mongoose.model<IPost>('Post', PostSchema);
