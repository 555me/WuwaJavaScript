"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestTimeComponentConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
IntVector2D_1 = require("./SubType/IntVector2D");
class QuestTimeComponentConfig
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
    get Location()
    {
        return this.location()
    }
    get Type()
    {
        return this.type()
    }
    get StatusType()
    {
        return this.statustype()
    }
    get ComponentIcon()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.componenticonLength(); this.componenticon, this)
    }
    get MultiPersonAvatar()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.multipersonavatarLength(); this.multipersonavatar, this)
    }
    get ComponentQualityFrame()
    {
        return this.componentqualityframe()
    }
    get ComponentQualityFrameHold()
    {
        return this.componentqualityframehold()
    }
    get HeadIconBgInTip()
    {
        return this.headiconbgintip()
    }
    get TipsQualityBg()
    {
        return this.tipsqualitybg()
    }
    get TipsTitle()
    {
        return this.tipstitle()
    }
    get TipsDesc()
    {
        return this.tipsdesc()
    }
    get TipsArea()
    {
        return this.tipsarea()
    }
    get TipsStatusDesc()
    {
        return this.tipsstatusdesc()
    }
    get AnimMovePoint()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.animmovepointLength(); this.animmovepoint, this)
    }
    get BranchFinishQuestNode()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.branchfinishquestnodeLength(); this.branchfinishquestnode, this)
    }
    get OnGoingDesc()
    {
        return this.ongoingdesc()
    }
    get MoveSpeed()
    {
        return this.movespeed()
    }
    get PathSpeed()
    {
        return this.pathspeed()
    }
    get HeadLoopEffect()
    {
        return this.headloopeffect()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsQuestTimeComponentConfig(t, i)
    {
        return (i || new QuestTimeComponentConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    location(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        return i ? (t || new IntVector2D_1.IntVector2D).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    type()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    statustype()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetComponenticonAt(t)
    {
        return this.componenticon(t)
    }
    componenticon(t, i)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    componenticonLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetMultipersonavatarAt(t)
    {
        return this.multipersonavatar(t)
    }
    multipersonavatar(t, i)
    {
        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    multipersonavatarLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    componentqualityframe(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    componentqualityframehold(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    headiconbgintip(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    tipsqualitybg(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    tipstitle(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    tipsdesc(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    tipsarea(t)
    {
        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    tipsstatusdesc(t)
    {
        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetAnimmovepointAt(t, i)
    {
        return this.animmovepoint(t)
    }
    animmovepoint(t, i)
    {
        var s = this.J7.__offset(this.z7, 32);
        return s ? (i || new IntVector2D_1.IntVector2D).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    animmovepointLength()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetBranchfinishquestnodeAt(t)
    {
        return this.branchfinishquestnode(t)
    }
    branchfinishquestnode(t)
    {
        var i = this.J7.__offset(this.z7, 34);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    branchfinishquestnodeLength()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    branchfinishquestnodeArray()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    ongoingdesc(t)
    {
        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    movespeed()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 2e3
    }
    pathspeed()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 2e3
    }
    headloopeffect(t)
    {
        var i = this.J7.__offset(this.z7, 42);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.QuestTimeComponentConfig = QuestTimeComponentConfig;
//# sourceMappingURL=QuestTimeComponentConfig.js.map
