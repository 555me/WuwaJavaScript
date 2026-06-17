"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryActivity = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class HonamiStoryActivity
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get ActivityId()
    {

        return this.activityid()
    }
    get LimitTime()
    {

        return this.limittime()
    }
    get LimitShopItemId()
    {

        return this.limitshopitemid()
    }
    get LimitShopItemMax()
    {

        return this.limitshopitemmax()
    }
    get ScoreItemId()
    {

        return this.scoreitemid()
    }
    get OutCoinItemId()
    {

        return this.outcoinitemid()
    }
    get InnerItemId()
    {

        return this.inneritemid()
    }
    get FailLeaveCoinRatio()
    {

        return this.failleavecoinratio()
    }
    get MainLineInstId()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.mainlineinstidLength(); this.mainlineinstid, this)
    }
    get MainLineInstIdUnlock()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.mainlineinstidunlockLength(); this.mainlineinstidunlockKey; this.mainlineinstidunlockValue, this)
    }
    mainlineinstidunlockKey(t)
    {

        return this.mainlineinstidunlock(t)?.key()
    }
    mainlineinstidunlockValue(t)
    {

        return this.mainlineinstidunlock(t)?.value()
    }
    get AreaInstId()
    {

        return this.areainstid()
    }
    get OriAreaDangerLevel()
    {

        return this.oriareadangerlevel()
    }
    get MaxAreaDangerLevel()
    {

        return this.maxareadangerlevel()
    }
    get TopTowerInstId()
    {

        return this.toptowerinstid()
    }
    get OriTopTowerDangerLevel()
    {

        return this.oritoptowerdangerlevel()
    }
    get MaxTopTowerDangerLevel()
    {

        return this.maxtoptowerdangerlevel()
    }
    get TopTowerVarName()
    {

        return this.toptowervarname()
    }
    get LimitShopId()
    {

        return this.limitshopid()
    }
    get ShopId()
    {

        return this.shopid()
    }
    get BottomWeaponLevel()
    {

        return this.bottomweaponlevel()
    }
    get BottomRoleLevel()
    {

        return this.bottomrolelevel()
    }
    get BottomSkillLevel()
    {

        return this.bottomskilllevel()
    }
    get TalentFuncId()
    {

        return this.talentfuncid()
    }
    get MascotFuncId()
    {

        return this.mascotfuncid()
    }
    get ItemCollectionFuncId()
    {

        return this.itemcollectionfuncid()
    }
    get SafeLeaveBuyFuncId()
    {

        return this.safeleavebuyfuncid()
    }
    get LifeSupportFuncId()
    {

        return this.lifesupportfuncid()
    }
    get LifeSupportUpFuncId()
    {

        return this.lifesupportupfuncid()
    }
    get EnhanceLevelFuncId()
    {

        return this.enhancelevelfuncid()
    }
    get AreaTaskFuncId()
    {

        return this.areataskfuncid()
    }
    get EquipRoleFuncId()
    {

        return this.equiprolefuncid()
    }
    get EquipWeaponFuncId()
    {

        return this.equipweaponfuncid()
    }
    get PreparationFuncId()
    {

        return this.preparationfuncid()
    }
    get PollutionFuncId()
    {

        return this.pollutionfuncid()
    }
    get ChangeDangerFuncId()
    {

        return this.changedangerfuncid()
    }
    get LvSelectOpenFuncId()
    {

        return this.lvselectopenfuncid()
    }
    get TowerOpenFuncId()
    {

        return this.toweropenfuncid()
    }
    get TowerName()
    {

        return this.towername()
    }
    get ShopFuncId()
    {

        return this.shopfuncid()
    }
    get HelpId()
    {

        return this.helpid()
    }
    get MarkId()
    {

        return this.markid()
    }
    get MainQuestId()
    {

        return this.mainquestid()
    }
    get MainDropQuality()
    {

        return this.maindropquality()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsHonamiStoryActivity(t, i)
    {

        return (i || new HonamiStoryActivity).__init(t.readInt32(t.position()) + t.position(), t)
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    limittime()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    limitshopitemid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    limitshopitemmax()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    scoreitemid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    outcoinitemid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    inneritemid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    failleavecoinratio()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetMainlineinstidAt(t)
    {

        return this.mainlineinstid(t)
    }
    mainlineinstid(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    mainlineinstidLength()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    mainlineinstidArray()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetMainlineinstidunlockAt(t, i)
    {

        return this.mainlineinstidunlock(t)
    }
    mainlineinstidunlock(t, i)
    {

        var e = this.J7.__offset(this.z7, 22);
        return e ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    mainlineinstidunlockLength()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    areainstid()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    oriareadangerlevel()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxareadangerlevel()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    toptowerinstid()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    oritoptowerdangerlevel()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxtoptowerdangerlevel()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    toptowervarname(t)
    {

        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    limitshopid()
    {

        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopid()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bottomweaponlevel()
    {

        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bottomrolelevel()
    {

        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bottomskilllevel()
    {

        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    talentfuncid()
    {

        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mascotfuncid()
    {

        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    itemcollectionfuncid()
    {

        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    safeleavebuyfuncid()
    {

        var t = this.J7.__offset(this.z7, 54);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lifesupportfuncid()
    {

        var t = this.J7.__offset(this.z7, 56);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lifesupportupfuncid()
    {

        var t = this.J7.__offset(this.z7, 58);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    enhancelevelfuncid()
    {

        var t = this.J7.__offset(this.z7, 60);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    areataskfuncid()
    {

        var t = this.J7.__offset(this.z7, 62);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    equiprolefuncid()
    {

        var t = this.J7.__offset(this.z7, 64);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    equipweaponfuncid()
    {

        var t = this.J7.__offset(this.z7, 66);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    preparationfuncid()
    {

        var t = this.J7.__offset(this.z7, 68);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    pollutionfuncid()
    {

        var t = this.J7.__offset(this.z7, 70);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    changedangerfuncid()
    {

        var t = this.J7.__offset(this.z7, 72);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lvselectopenfuncid()
    {

        var t = this.J7.__offset(this.z7, 74);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    toweropenfuncid()
    {

        var t = this.J7.__offset(this.z7, 76);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    towername(t)
    {

        var i = this.J7.__offset(this.z7, 78);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    shopfuncid()
    {

        var t = this.J7.__offset(this.z7, 80);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    helpid()
    {

        var t = this.J7.__offset(this.z7, 82);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    markid()
    {

        var t = this.J7.__offset(this.z7, 84);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mainquestid()
    {

        var t = this.J7.__offset(this.z7, 86);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maindropquality()
    {

        var t = this.J7.__offset(this.z7, 88);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.HonamiStoryActivity = HonamiStoryActivity;
//# sourceMappingURL=HonamiStoryActivity.js.map
