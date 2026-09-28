"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlRole = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DangoBrawlRole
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
    get OccupationId()
    {
        return this.occupationid()
    }
    get WobblePlateId()
    {
        return this.wobbleplateid()
    }
    get NoSpeItemLimit()
    {
        return this.nospeitemlimit()
    }
    get Gender()
    {
        return this.gender()
    }
    get SortIndex()
    {
        return this.sortindex()
    }
    get Name()
    {
        return this.name()
    }
    get Desc()
    {
        return this.desc()
    }
    get UnlockCondDesc()
    {
        return this.unlockconddesc()
    }
    get RoleIcon()
    {
        return this.roleicon()
    }
    get RoleHoldIcon()
    {
        return this.roleholdicon()
    }
    get RoleSelIcon()
    {
        return this.roleselicon()
    }
    get RoleBigIcon()
    {
        return this.rolebigicon()
    }
    get RoleBuffIcon()
    {
        return this.rolebufficon()
    }
    get RoleUnlockIcon()
    {
        return this.roleunlockicon()
    }
    get BagIcon()
    {
        return this.bagicon()
    }
    get Icon()
    {
        return this.icon()
    }
    get LogIcon()
    {
        return this.logicon()
    }
    get QualityId()
    {
        return this.qualityid()
    }
    get AttributesDescription()
    {
        return this.attributesdescription()
    }
    get SpineAtlasPath()
    {
        return this.spineatlaspath()
    }
    get SpineSkeletonDataPath()
    {
        return this.spineskeletondatapath()
    }
    get UnlockSpineAtlasPath()
    {
        return this.unlockspineatlaspath()
    }
    get UnlockSpineSkeletonDataPath()
    {
        return this.unlockspineskeletondatapath()
    }
    get UnlockSpineAnim()
    {
        return this.unlockspineanim()
    }
    get ModelId()
    {
        return this.modelid()
    }
    get BlueprintPath()
    {
        return this.blueprintpath()
    }
    get ABpPath()
    {
        return this.abppath()
    }
    get MontageIdle()
    {
        return this.montageidle()
    }
    get MontageAttack()
    {
        return this.montageattack()
    }
    get MontageAttackLoop()
    {
        return this.montageattackloop()
    }
    get MontageAttackEnd()
    {
        return this.montageattackend()
    }
    get MontageSuccess()
    {
        return this.montagesuccess()
    }
    get MontageFail()
    {
        return this.montagefail()
    }
    get TrashTalkIdList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.trashtalkidlistLength(); this.trashtalkidlist, this)
    }
    get ShopIdleSpineAnim()
    {
        return this.shopidlespineanim()
    }
    get ShopTipsTalkIdList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.shoptipstalkidlistLength(); this.shoptipstalkidlist, this)
    }
    get ShopTipsTalkSpineAnim()
    {
        return this.shoptipstalkspineanim()
    }
    get ShopTrashTalkIdList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.shoptrashtalkidlistLength(); this.shoptrashtalkidlist, this)
    }
    get ShopTrashTalkSpineAnim()
    {
        return this.shoptrashtalkspineanim()
    }
    get ShopWeaponTalkIdList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.shopweapontalkidlistLength(); this.shopweapontalkidlist, this)
    }
    get ShopWeaponTalkSpineAnim()
    {
        return this.shopweapontalkspineanim()
    }
    get ShopCostUpTalkIdList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.shopcostuptalkidlistLength(); this.shopcostuptalkidlist, this)
    }
    get ShopCostUpTalkSpineAnim()
    {
        return this.shopcostuptalkspineanim()
    }
    get WinFlowListName()
    {
        return this.winflowlistname()
    }
    get WinFlowId()
    {
        return this.winflowid()
    }
    get WinStateId()
    {
        return this.winstateid()
    }
    get LoseFlowListName()
    {
        return this.loseflowlistname()
    }
    get LoseFlowId()
    {
        return this.loseflowid()
    }
    get LoseStateId()
    {
        return this.losestateid()
    }
    get AudioRoleSelect()
    {
        return this.audioroleselect()
    }
    get AudioAttackStart()
    {
        return this.audioattackstart()
    }
    get AudioRoundWin()
    {
        return this.audioroundwin()
    }
    get AudioSettleDefeated()
    {
        return this.audiosettledefeated()
    }
    get HitDAPath()
    {
        return this.hitdapath()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDangoBrawlRole(t, i)
    {
        return (i || new DangoBrawlRole).__init(t.readInt32(t.position()) + t.position(), t)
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
    occupationid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    wobbleplateid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    nospeitemlimit()
    {
        var t = this.J7.__offset(this.z7, 12);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    gender()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortindex()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    desc(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    unlockconddesc(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    roleicon(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    roleholdicon(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    roleselicon(t)
    {
        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    rolebigicon(t)
    {
        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    rolebufficon(t)
    {
        var i = this.J7.__offset(this.z7, 32);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    roleunlockicon(t)
    {
        var i = this.J7.__offset(this.z7, 34);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bagicon(t)
    {
        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 38);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    logicon(t)
    {
        var i = this.J7.__offset(this.z7, 40);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    qualityid()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    attributesdescription(t)
    {
        var i = this.J7.__offset(this.z7, 44);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    spineatlaspath(t)
    {
        var i = this.J7.__offset(this.z7, 46);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    spineskeletondatapath(t)
    {
        var i = this.J7.__offset(this.z7, 48);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    unlockspineatlaspath(t)
    {
        var i = this.J7.__offset(this.z7, 50);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    unlockspineskeletondatapath(t)
    {
        var i = this.J7.__offset(this.z7, 52);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    unlockspineanim(t)
    {
        var i = this.J7.__offset(this.z7, 54);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    modelid()
    {
        var t = this.J7.__offset(this.z7, 56);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    blueprintpath(t)
    {
        var i = this.J7.__offset(this.z7, 58);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    abppath(t)
    {
        var i = this.J7.__offset(this.z7, 60);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    montageidle(t)
    {
        var i = this.J7.__offset(this.z7, 62);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    montageattack(t)
    {
        var i = this.J7.__offset(this.z7, 64);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    montageattackloop(t)
    {
        var i = this.J7.__offset(this.z7, 66);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    montageattackend(t)
    {
        var i = this.J7.__offset(this.z7, 68);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    montagesuccess(t)
    {
        var i = this.J7.__offset(this.z7, 70);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    montagefail(t)
    {
        var i = this.J7.__offset(this.z7, 72);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetTrashtalkidlistAt(t)
    {
        return this.trashtalkidlist(t)
    }
    trashtalkidlist(t)
    {
        var i = this.J7.__offset(this.z7, 74);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    trashtalkidlistLength()
    {
        var t = this.J7.__offset(this.z7, 74);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    trashtalkidlistArray()
    {
        var t = this.J7.__offset(this.z7, 74);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    shopidlespineanim(t)
    {
        var i = this.J7.__offset(this.z7, 76);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetShoptipstalkidlistAt(t)
    {
        return this.shoptipstalkidlist(t)
    }
    shoptipstalkidlist(t)
    {
        var i = this.J7.__offset(this.z7, 78);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    shoptipstalkidlistLength()
    {
        var t = this.J7.__offset(this.z7, 78);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    shoptipstalkidlistArray()
    {
        var t = this.J7.__offset(this.z7, 78);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    shoptipstalkspineanim(t)
    {
        var i = this.J7.__offset(this.z7, 80);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetShoptrashtalkidlistAt(t)
    {
        return this.shoptrashtalkidlist(t)
    }
    shoptrashtalkidlist(t)
    {
        var i = this.J7.__offset(this.z7, 82);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    shoptrashtalkidlistLength()
    {
        var t = this.J7.__offset(this.z7, 82);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    shoptrashtalkidlistArray()
    {
        var t = this.J7.__offset(this.z7, 82);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    shoptrashtalkspineanim(t)
    {
        var i = this.J7.__offset(this.z7, 84);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetShopweapontalkidlistAt(t)
    {
        return this.shopweapontalkidlist(t)
    }
    shopweapontalkidlist(t)
    {
        var i = this.J7.__offset(this.z7, 86);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    shopweapontalkidlistLength()
    {
        var t = this.J7.__offset(this.z7, 86);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    shopweapontalkidlistArray()
    {
        var t = this.J7.__offset(this.z7, 86);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    shopweapontalkspineanim(t)
    {
        var i = this.J7.__offset(this.z7, 88);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetShopcostuptalkidlistAt(t)
    {
        return this.shopcostuptalkidlist(t)
    }
    shopcostuptalkidlist(t)
    {
        var i = this.J7.__offset(this.z7, 90);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    shopcostuptalkidlistLength()
    {
        var t = this.J7.__offset(this.z7, 90);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    shopcostuptalkidlistArray()
    {
        var t = this.J7.__offset(this.z7, 90);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    shopcostuptalkspineanim(t)
    {
        var i = this.J7.__offset(this.z7, 92);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    winflowlistname(t)
    {
        var i = this.J7.__offset(this.z7, 94);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    winflowid()
    {
        var t = this.J7.__offset(this.z7, 96);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    winstateid()
    {
        var t = this.J7.__offset(this.z7, 98);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    loseflowlistname(t)
    {
        var i = this.J7.__offset(this.z7, 100);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    loseflowid()
    {
        var t = this.J7.__offset(this.z7, 102);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    losestateid()
    {
        var t = this.J7.__offset(this.z7, 104);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    audioroleselect(t)
    {
        var i = this.J7.__offset(this.z7, 106);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    audioattackstart(t)
    {
        var i = this.J7.__offset(this.z7, 108);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    audioroundwin(t)
    {
        var i = this.J7.__offset(this.z7, 110);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    audiosettledefeated(t)
    {
        var i = this.J7.__offset(this.z7, 112);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    hitdapath(t)
    {
        var i = this.J7.__offset(this.z7, 114);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.DangoBrawlRole = DangoBrawlRole;
//# sourceMappingURL=DangoBrawlRole.js.map
