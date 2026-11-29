"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaAttrDisplayInfo = void 0;
class MechaAttrDisplayInfo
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
    get DisplayInAttrTabView()
    {
        return this.displayinattrtabview()
    }
    get DisplayInAttrDetailView()
    {
        return this.displayinattrdetailview()
    }
    get DisplayInLevelUpView()
    {
        return this.displayinlevelupview()
    }
    get IsBattleAttr()
    {
        return this.isbattleattr()
    }
    get AttrId()
    {
        return this.attrid()
    }
    get AttrTabViewDisplayPriority()
    {
        return this.attrtabviewdisplaypriority()
    }
    get AttrDetailViewDisplayPriority()
    {
        return this.attrdetailviewdisplaypriority()
    }
    get LevelUpViewDisplayPriority()
    {
        return this.levelupviewdisplaypriority()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMechaAttrDisplayInfo(t, i)
    {
        return (i || new MechaAttrDisplayInfo).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    displayinattrtabview()
    {
        var t = this.J7.__offset(this.z7, 6);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    displayinattrdetailview()
    {
        var t = this.J7.__offset(this.z7, 8);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    displayinlevelupview()
    {
        var t = this.J7.__offset(this.z7, 10);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    isbattleattr()
    {
        var t = this.J7.__offset(this.z7, 12);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    attrid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    attrtabviewdisplaypriority()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    attrdetailviewdisplaypriority()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelupviewdisplaypriority()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MechaAttrDisplayInfo = MechaAttrDisplayInfo;
//# sourceMappingURL=MechaAttrDisplayInfo.js.map
