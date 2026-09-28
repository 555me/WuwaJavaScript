"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleSpecialEnergyBar = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
SpecialEnergyBarAiMiSi_1 = require("./Role/SpecialEnergyBarAiMiSi");
SpecialEnergyBarAoGuSiTa_1 = require("./Role/SpecialEnergyBarAoGuSiTa");
SpecialEnergyBarBuLanTe_1 = require("./Role/SpecialEnergyBarBuLanTe");
SpecialEnergyBarBuLing_1 = require("./Role/SpecialEnergyBarBuLing");
SpecialEnergyBarChiXia_1 = require("./Role/SpecialEnergyBarChiXia");
SpecialEnergyBarChun_1 = require("./Role/SpecialEnergyBarChun");
SpecialEnergyBarDaniya_1 = require("./Role/SpecialEnergyBarDaniya");
SpecialEnergyBarDengDeng_1 = require("./Role/SpecialEnergyBarDengDeng");
SpecialEnergyBarFeibi_1 = require("./Role/SpecialEnergyBarFeibi");
SpecialEnergyBarFeiXue_1 = require("./Role/SpecialEnergyBarFeiXue");
SpecialEnergyBarFuLuoLuo_1 = require("./Role/SpecialEnergyBarFuLuoLuo");
SpecialEnergyBarJiaBeiLiNa_1 = require("./Role/SpecialEnergyBarJiaBeiLiNa");
SpecialEnergyBarJianXin_1 = require("./Role/SpecialEnergyBarJianXin");
SpecialEnergyBarJingRan_1 = require("./Role/SpecialEnergyBarJingRan");
SpecialEnergyBarJinXi_1 = require("./Role/SpecialEnergyBarJinXi");
SpecialEnergyBarKanTeLeiLa_1 = require("./Role/SpecialEnergyBarKanTeLeiLa");
SpecialEnergyBarKaTiXiYa_1 = require("./Role/SpecialEnergyBarKaTiXiYa");
SpecialEnergyBarKeLaiTa_1 = require("./Role/SpecialEnergyBarKeLaiTa");
SpecialEnergyBarKeLaiTaUltra_1 = require("./Role/SpecialEnergyBarKeLaiTaUltra");
SpecialEnergyBarLinNai_1 = require("./Role/SpecialEnergyBarLinNai");
SpecialEnergyBarLuhes_1 = require("./Role/SpecialEnergyBarLuhes");
SpecialEnergyBarLuoKeKe_1 = require("./Role/SpecialEnergyBarLuoKeKe");
SpecialEnergyBarLuosela_1 = require("./Role/SpecialEnergyBarLuosela");
SpecialEnergyBarLuPa_1 = require("./Role/SpecialEnergyBarLuPa");
SpecialEnergyBarLuXi_1 = require("./Role/SpecialEnergyBarLuXi");
SpecialEnergyBarMoNing_1 = require("./Role/SpecialEnergyBarMoNing");
SpecialEnergyBarQianXiao_1 = require("./Role/SpecialEnergyBarQianXiao");
SpecialEnergyBarQingXiao_1 = require("./Role/SpecialEnergyBarQingXiao");
SpecialEnergyBarQiuYuan_1 = require("./Role/SpecialEnergyBarQiuYuan");
SpecialEnergyBarRuibeika_1 = require("./Role/SpecialEnergyBarRuibeika");
SpecialEnergyBarSanHua_1 = require("./Role/SpecialEnergyBarSanHua");
SpecialEnergyBarSuisui_1 = require("./Role/SpecialEnergyBarSuisui");
SpecialEnergyBarSuizhe_1 = require("./Role/SpecialEnergyBarSuizhe");
SpecialEnergyBarSuoMing_1 = require("./Role/SpecialEnergyBarSuoMing");
SpecialEnergyBarThunder_1 = require("./Role/SpecialEnergyBarThunder");
SpecialEnergyBarWind_1 = require("./Role/SpecialEnergyBarWind");
SpecialEnergyBarXiaKong_1 = require("./Role/SpecialEnergyBarXiaKong");
SpecialEnergyBarXiangLiYao_1 = require("./Role/SpecialEnergyBarXiangLiYao");
SpecialEnergyBarXigelika_1 = require("./Role/SpecialEnergyBarXigelika");
SpecialEnergyBarXinYueHu_1 = require("./Role/SpecialEnergyBarXinYueHu");
SpecialEnergyBarXuanling_1 = require("./Role/SpecialEnergyBarXuanling");
SpecialEnergyBarYouNuo_1 = require("./Role/SpecialEnergyBarYouNuo");
SpecialEnergyBarZanni_1 = require("./Role/SpecialEnergyBarZanni");
SpecialEnergyBarZheZhi_1 = require("./Role/SpecialEnergyBarZheZhi");
SpecialEnergyBarMorph_1 = require("./SpecialEnergyBarMorph");
SpecialEnergyBarMorphCountDown_1 = require("./SpecialEnergyBarMorphCountDown");
SpecialEnergyBarMorphPlayUse_1 = require("./SpecialEnergyBarMorphPlayUse");
SpecialEnergyBarPoint_1 = require("./SpecialEnergyBarPoint");
SpecialEnergyBarPointGraduate_1 = require("./SpecialEnergyBarPointGraduate");
SpecialEnergyBarSlot_1 = require("./SpecialEnergyBarSlot");
specialEnergyBarClassMap = new Map([[11, SpecialEnergyBarChun_1.SpecialEnergyBarChun], [150402, SpecialEnergyBarDengDeng_1.SpecialEnergyBarDengDeng], [110701, SpecialEnergyBarKeLaiTa_1.SpecialEnergyBarKeLaiTa], [110702, SpecialEnergyBarKeLaiTaUltra_1.SpecialEnergyBarKeLaiTaUltra], [160600, SpecialEnergyBarLuoKeKe_1.SpecialEnergyBarLuoKeKe], [120600, SpecialEnergyBarBuLanTe_1.SpecialEnergyBarBuLanTe], [150601, SpecialEnergyBarFeibi_1.SpecialEnergyBarFeibi], [160700, SpecialEnergyBarKanTeLeiLa_1.SpecialEnergyBarKanTeLeiLa], [140600, SpecialEnergyBarWind_1.SpecialEnergyBarWind], [140700, SpecialEnergyBarXiaKong_1.SpecialEnergyBarXiaKong], [150700, SpecialEnergyBarZanni_1.SpecialEnergyBarZanni], [120700, SpecialEnergyBarLuPa_1.SpecialEnergyBarLuPa], [140900, SpecialEnergyBarKaTiXiYa_1.SpecialEnergyBarKaTiXiYa], [502100, SpecialEnergyBarMorphPlayUse_1.SpecialEnergyBarMorphPlayUse], [160800, SpecialEnergyBarFuLuoLuo_1.SpecialEnergyBarFuLuoLuo], [141e3, SpecialEnergyBarYouNuo_1.SpecialEnergyBarYouNuo], [130600, SpecialEnergyBarAoGuSiTa_1.SpecialEnergyBarAoGuSiTa], [141100, SpecialEnergyBarQiuYuan_1.SpecialEnergyBarQiuYuan], [120800, SpecialEnergyBarJiaBeiLiNa_1.SpecialEnergyBarJiaBeiLiNa], [130700, SpecialEnergyBarBuLing_1.SpecialEnergyBarBuLing], [121e3, SpecialEnergyBarAiMiSi_1.SpecialEnergyBarAiMiSi], [150800, SpecialEnergyBarQianXiao_1.SpecialEnergyBarQianXiao], [120900, SpecialEnergyBarMoNing_1.SpecialEnergyBarMoNing], [150900, SpecialEnergyBarLinNai_1.SpecialEnergyBarLinNai], [151001, SpecialEnergyBarLuhes_1.SpecialEnergyBarLuhes], [121101, SpecialEnergyBarDaniya_1.SpecialEnergyBarDaniya], [110801, SpecialEnergyBarFeiXue_1.SpecialEnergyBarFeiXue], [141200, SpecialEnergyBarXigelika_1.SpecialEnergyBarXigelika], [110901, SpecialEnergyBarLuosela_1.SpecialEnergyBarLuosela], [151100, SpecialEnergyBarLuXi_1.SpecialEnergyBarLuXi], [130800, SpecialEnergyBarRuibeika_1.SpecialEnergyBarRuibeika], [141300, SpecialEnergyBarQingXiao_1.SpecialEnergyBarQingXiao], [800400, SpecialEnergyBarSuizhe_1.SpecialEnergyBarSuizhe], [130900, SpecialEnergyBarThunder_1.SpecialEnergyBarThunder], [161001, SpecialEnergyBarXuanling_1.SpecialEnergyBarXuanling], [111001, SpecialEnergyBarSuisui_1.SpecialEnergyBarSuisui], [121201, SpecialEnergyBarJingRan_1.SpecialEnergyBarJingRan], [131200, SpecialEnergyBarSuoMing_1.SpecialEnergyBarSuoMing], [131100, SpecialEnergyBarXinYueHu_1.SpecialEnergyBarXinYueHu]]);
specialEnergyBarClassList = [SpecialEnergyBarPoint_1.SpecialEnergyBarPoint, SpecialEnergyBarSlot_1.SpecialEnergyBarSlot, SpecialEnergyBarPointGraduate_1.SpecialEnergyBarPointGraduate, SpecialEnergyBarMorph_1.SpecialEnergyBarMorph, SpecialEnergyBarMorph_1.SpecialEnergyBarMorph, SpecialEnergyBarMorphCountDown_1.SpecialEnergyBarMorphCountDown, SpecialEnergyBarJianXin_1.SpecialEnergyBarJianXin, SpecialEnergyBarSanHua_1.SpecialEnergyBarSanHua, SpecialEnergyBarChiXia_1.SpecialEnergyBarChiXia, SpecialEnergyBarMorphCountDown_1.SpecialEnergyBarMorphCountDown, SpecialEnergyBarJinXi_1.SpecialEnergyBarMorphJinXi, SpecialEnergyBarXiangLiYao_1.SpecialEnergyBarXiangLiYao, SpecialEnergyBarZheZhi_1.SpecialEnergyBarZheZhi];
class RoleSpecialEnergyBar
{
    constructor()
    {
        this.Wst = void 0;
        this.hdt = new Map;
        this.ldt = [];
        this.lne = (e, r) =>
        {
            this._dt(!0)
        }
    }
    async InitAsync(e, r)
    {
        this.Wst = r;
        var a = this.udt(r);
        if (a)
        {
            var i = [];
            if (i.push(this.cdt(e, r, 0, a)), a.TagEnergyBarIdMap)
                for (var [n, l] of a.TagEnergyBarIdMap)
                {
                    this.mdt(n; this.lne);
                    l = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(l);
                    l && i.push(this.cdt(e, r, n, l))
                }
            this._dt(), await Promise.all(i)
        }
    }
    SetVisible(e)
    {
        for (const r of this.hdt.values()) r.SetVisible(e, 0)
    }
    Destroy()
    {
        this.FYe();
        for (const e of this.hdt.values()) e.Destroy();
        this.hdt.clear()
    }
    Tick(e)
    {
        for (const r of this.hdt.values()) r.Tick(e)
    }
    udt(e)
    {
        if (e?.EntityHandle?.Valid)
        {
            e = e.RoleConfig;
            if (e)
            {
                e = e.SpecialEnergyBarId;
                if (0 !== e) return ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(e)
            }
        }
    }
    async cdt(e, r, a, i)
    {
        let n = specialEnergyBarClassMap.get(i.ExtraType);
        var l = new(n = n || specialEnergyBarClassList[i.PrefabType]);
        l.InitData(r, i);
        this.hdt.set(a, l), await l.InitByPathAsync(e, i.PrefabPath)
    }
    _dt(r = !1)
    {
        if (this.hdt.size <= 1) this.hdt.get(0)?.SetVisible(!0, 1);
        else
        {
            var a, i;
            n = this.Wst?.GameplayTagComponent;
            let e = 0;
            for (const g of this.hdt.keys())
                if (0 !== g && n?.HasTag(g))
                {
                    e = g;
                    break
                } for ([a, i] of this.hdt)
            {
                var l = a === e;
                i.SetVisible(l, 1), r && i.OnChangeVisibleByTagChange(l)
            }
        }
    }
    mdt(e, r)
    {
        var a = this.Wst?.GameplayTagComponent;
        a && (a = a.ListenForTagAddOrRemove(e, r); this.ldt.push(a))
    }
    FYe()
    {
        if (this.ldt)
        {
            for (const e of this.ldt) e.EndTask();
            this.ldt.length = 0
        }
    }
}
exports.RoleSpecialEnergyBar = RoleSpecialEnergyBar;
//# sourceMappingURL=RoleSpecialEnergyBar.js.map
