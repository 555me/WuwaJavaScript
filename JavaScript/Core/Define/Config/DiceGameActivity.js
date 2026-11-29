"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiceGameActivity = void 0;
class DiceGameActivity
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
    get BpExpItemId()
    {
        return this.bpexpitemid()
    }
    get UnlockAccountLevel()
    {
        return this.unlockaccountlevel()
    }
    get GuideNpcId()
    {
        return this.guidenpcid()
    }
    get DiceEquipMaxCount()
    {
        return this.diceequipmaxcount()
    }
    get RedDiceEquipMaxCount()
    {
        return this.reddiceequipmaxcount()
    }
    get CoreBadgeEquipMaxCount()
    {
        return this.corebadgeequipmaxcount()
    }
    get BadgeEquipMaxCount()
    {
        return this.badgeequipmaxcount()
    }
    get PlanNameMaxLength()
    {
        return this.plannamemaxlength()
    }
    get MaxPlanCount()
    {
        return this.maxplancount()
    }
    get DefaultPreset()
    {
        return this.defaultpreset()
    }
    get InitItemDrop()
    {
        return this.inititemdrop()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDiceGameActivity(t, i)
    {
        return (i || new DiceGameActivity).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bpexpitemid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockaccountlevel()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    guidenpcid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    diceequipmaxcount()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 6
    }
    reddiceequipmaxcount()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    corebadgeequipmaxcount()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    badgeequipmaxcount()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 3
    }
    plannamemaxlength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 12
    }
    maxplancount()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 8
    }
    defaultpreset()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    inititemdrop()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DiceGameActivity = DiceGameActivity;
//# sourceMappingURL=DiceGameActivity.js.map
