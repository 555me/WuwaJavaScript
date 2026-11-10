"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolQuestNode = void 0;
class SolarSchoolQuestNode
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
    get ActivityId()
    {
        return this.activityid()
    }
    get PreNodeId()
    {
        return this.prenodeid()
    }
    get UnlockConditionGroupId()
    {
        return this.unlockconditiongroupid()
    }
    get AvailableConditionGroupId()
    {
        return this.availableconditiongroupid()
    }
    get ActionId()
    {
        return this.actionid()
    }
    get TriggerTiming()
    {
        return this.triggertiming()
    }
    get TriggerParam()
    {
        return this.triggerparam()
    }
    get Priority()
    {
        return this.priority()
    }
    get BitFlag()
    {
        return this.bitflag()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolQuestNode(t, i)
    {
        return (i || new SolarSchoolQuestNode).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    prenodeid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockconditiongroupid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    availableconditiongroupid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    actionid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    triggertiming()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    triggerparam()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    priority()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bitflag()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SolarSchoolQuestNode = SolarSchoolQuestNode;
//# sourceMappingURL=SolarSchoolQuestNode.js.map
