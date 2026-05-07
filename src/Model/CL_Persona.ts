export default class CL_Persona{
 protected _nombre:string;
 protected _apellido:string;
 protected _cedula:string;
 protected _sexo:string;
 protected _fechan:string;
 constructor(nombre:string,apellido:string,cedula:string,sexo:string,fechan:string){
    this._nombre=nombre;
    this._apellido=apellido;
    this._cedula=cedula;
    this._sexo=sexo;
    this._fechan=fechan;
 }
 set nombre(nombre:string){this._nombre=nombre;}
 get nombre():string{return this._nombre;}
 set apellido(apellido:string){this._apellido=apellido;}
 get apellido(){return this._apellido;}
 set cedula(cedula:string){this._cedula=cedula;}
 get cedula():string{return this._cedula;}
 set sexo(sexo:string){this._sexo=sexo;}
 get sexo(){return this._sexo;}
 set fechan(fechan:string){this._fechan=fechan;}
 get fechan(){return this._fechan;}
}