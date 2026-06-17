"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrialMotor = void 0;
class TrialMotor
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {

        return this.id()
    }
    get MotorLoadProjectId()
    {

        return this.motorloadprojectid()
    }
    get MotorLoadType()
    {

        return this.motorloadtype()
    }
    get Level()
    {

        return this.level()
    }
    get UseMotorTechTree()
    {

        return this.usemotortechtree()
    }
    get TechTreeType()
    {

        return this.techtreetype()
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsTrialMotor(t, r)
    {

        return (r || new TrialMotor).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    motorloadprojectid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    motorloadtype()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    level()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    usemotortechtree()
    {

        var t = this.J7.__offset(this.z7, 12);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    techtreetype()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.TrialMotor = TrialMotor;
//# sourceMappingURL=TrialMotor.js.map
