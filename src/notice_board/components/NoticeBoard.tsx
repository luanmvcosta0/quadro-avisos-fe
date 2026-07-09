import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

function NoticeBoard() {
  return (
    <div className="h-full w-full flex items-center justify-center">
      <Card className="w-[50%] h-[90%]">
        <CardHeader>
          <CardTitle className="text-2xl">Quadro de Avisos</CardTitle>
          <CardDescription>
            Crie seus avisos para os outros verem
          </CardDescription>
          <CardAction>
            <Button className="cursor-pointer">Novo Aviso</Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label>Titulo</Label>
                <Input
                  id="title"
                  type="text"
                  placeholder="Titulo do aviso"
                  required
                ></Input>
              </div>
              <div className="grid gap-2">
                <Label>Categoria</Label>
                <Input
                  id="category"
                  type="text"
                  placeholder="Categoria do aviso"
                  required
                ></Input>
              </div>
              <div className="grid gap-2">
                <Label>Descrição</Label>
                <Input
                  id="description"
                  type="text"
                  placeholder="Descrição do aviso"
                  required
                  className="h-50"
                ></Input>
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full cursor-pointer">
            Enviar
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default NoticeBoard;
