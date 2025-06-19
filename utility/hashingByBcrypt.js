import bcrypt from "bcryptjs";

export default async function bcryptJSHashed(password){
    var salt = bcrypt.genSaltSync(10);
    const hashedPassword = await bcrypt.hash(password,salt);

    return hashedPassword;
}