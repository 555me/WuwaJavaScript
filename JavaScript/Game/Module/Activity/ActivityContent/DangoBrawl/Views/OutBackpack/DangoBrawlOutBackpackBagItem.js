"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOutBackpackBagItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlStarUtil_1 = require("../../Util/DangoBrawlStarUtil");
DangoBrawlGeneralStar_1 = require("../DangoBrawlGeneralStar");
DangoBrawlOutBackpackCostItem_1 = require("./DangoBrawlOutBackpackCostItem");
DangoBrawlOutBackpackItemBase_1 = require("./DangoBrawlOutBackpackItemBase");
class DangoBrawlOutBackpackBagItem extends DangoBrawlOutBackpackItemBase_1.DangoBrawlOutBackpackItemBase
{
    constructor()
    {
        super(...arguments);
        this.RTv = [];
        this.dQS = [];
        this.U1a = void 0
    }
    get PXS()
    {
        return this.GetTexture(18)
    }
    get bXS()
    {
        return this.GetTexture(24)
    }
    get TeM()
    {
        return this.GetItem(17)
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([9, UE.UIItem]);
        this.ComponentRegisterInfos.push([10, UE.UIItem]);
        this.ComponentRegisterInfos.push([11, UE.UIItem]);
        this.ComponentRegisterInfos.push([12, UE.UIItem]);
        this.ComponentRegisterInfos.push([13, UE.UIItem]);
        this.ComponentRegisterInfos.push([17, UE.UIItem]);
        this.ComponentRegisterInfos.push([18, UE.UITexture]);
        this.ComponentRegisterInfos.push([24, UE.UITexture]);
        this.ComponentRegisterInfos.push([21, UE.UIItem]);
        this.ComponentRegisterInfos.push([22, UE.UIItem]);
        this.ComponentRegisterInfos.push([26, UE.UINiagara])
    }
    CollectIconTextures(t)
    {
        super.CollectIconTextures(t), void 0 !== this.PXS && t.push(this.PXS), void 0 !== this.bXS && t.push(this.bXS)
    }
    async OnBeforeStartAsync()
    {
        this.GetItem(10)?.SetUIActive(!1);
        this.GetItem(13)?.SetUIActive(!1);
        this.GetItem(9)?.SetUIActive(!1);
        this.GetItem(12)?.SetUIActive(!1);
        this.lOM(), await this.Yry()
    }
    RefreshView()
    {
        super.RefreshView();
        this.RGt();
        this.rXS();
        this.SetSelected(!1)
    }
    ResetOnInit()
    {
        this.SetStarsContentActive(!1);
        this.SetBlurContentActive(!1);
        this.lOM(), super.ResetOnInit()
    }
    SetSelected(t, i)
    {
        this.CanSelect && (super.SetSelected(t), t ? void 0 !== i ? this.ShowStarsDisplayWithFill(i) : this.ShowStarsDisplay(!0) : this.ShowStarsDisplay(!1))
    }
    async Yry()
    {
        var t = this.GetItem(11);
        this.U1a = new DangoBrawlOutBackpackCostItem_1.DangoBrawlOutBackpackCostItem, await this.U1a.CreateThenShowByActorAsync(t.GetOwner())
    }
    RGt()
    {
        var t;
        void 0 === this.U1a || void 0 === this.MyItemData || this.MyItemData.MyConfigId <= 0 || void 0 !== (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.MyItemData.MyConfigId)) && (t = t.Cost; this.U1a.SetUiActive(0 < t); this.U1a.SetCostNum(t))
    }
    rXS()
    {
        var t;
        void 0 === this.TeM || void 0 === this.MyItemData || this.MyItemData.MyConfigId <= 0 || void 0 !== (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.MyItemData.MyConfigId)) && this.TeM.SetUIActive(t.IsSpeItem)
    }
    SetStarsContentActive(t)
    {
        this.GetItem(9)?.SetUIActive(t)
    }
    ShowStarsDisplay(t; i = !0)
    {
        this.GetItem(10)?.SetUIActive(!1), !t || (this.MyItemData?.StarPanelPosList.length ?? 0) <= 0 ? this.SetStarsContentActive(!1) : (this.SetStarsContentActive(!0); this.ReM(i))
    }
    ShowStarsDisplayWithFill(t)
    {
        this.GetItem(10)?.SetUIActive(!1), (this.MyItemData?.StarPanelPosList.length ?? 0) <= 0 ? this.SetStarsContentActive(!1) : (this.SetStarsContentActive(!0); this.weM(t))
    }
    async ReM(t)
    {
        await this.rJS();
        this.obv(t)
    }
    async weM(t)
    {
        await this.rJS();
        var i = this.obv(!1);
        void 0 !== this.MyItemData && 0 !== i.length && DangoBrawlStarUtil_1.DangoBrawlStarUtil.RefreshStarFillByOutLayout(this.RTv, i; this.MyItemData, t)
    }
    async rJS()
    {
        this.GetItem(10)?.SetUIActive(!1);
        var t = (this.MyItemData?.StarPanelPosList.length ?? 0) - this.RTv.length;
        0 < t && await this.LTv(t)
    }
    async LTv(i)
    {
        var s = this.GetItem(10);
        a = this.GetItem(9);
        e = (s.SetUIActive(!1), []);
        for (let t = 0; t < i; t++)
        {
            var r;
            h = LguiUtil_1.LguiUtil.CopyItem(s, a);
            void 0 !== h && (h.SetUIActive(!0); r = new DangoBrawlGeneralStar_1.DangoBrawlGeneralStar; this.RTv.push(r), e.push(r.CreateThenShowByActorAsync(h.GetOwner())))
        }
        0 < e.length && await Promise.all(e)
    }
    obv(i = !0)
    {
        if (void 0 === this.MyItemData) return [];
        var t = this.MyItemData.StarPanelPosList;
        s = this.MyItemData.LeftTopPos;
        a = [];
        for (const h of t) a.push(new DangoBrawlInterface_1.PanelPos(s.RowIndex + h.RowIndex, s.ColIndex + h.ColIndex));
        a.sort((t, i) => t.RowIndex !== i.RowIndex ? t.RowIndex - i.RowIndex : t.ColIndex - i.ColIndex);
        for (let t = 0; t < this.RTv.length; t++)
        {
            var e;
            r = this.RTv[t];
            t >= a.length ? (r.GetRootItem()?.SetUIActive(!1); r.SetStarVisible(!1)) : (e = a[t]; r.GetRootItem()?.SetUIActive(!0); r.SetStarVisible(i); r.SetUiRelativeLocation(new UE.Vector2D((e.ColIndex - s.ColIndex) * this.OutGridSize, -(e.RowIndex - s.RowIndex) * this.OutGridSize)))
        }
        return a
    }
    SetBlurContentActive(t)
    {
        this.GetItem(12)?.SetUIActive(t)
    }
    ShowBlurGridsDisplay(t)
    {
        this.SetBlurContentActive(t), t && (this.LeM(); this.mQS())
    }
    LeM()
    {
        var t = this.MyItemData?.PanelPosList.length ?? 0;
        i = this.GetItem(13);
        s = this.GetItem(12);
        if (!(void 0 === i || void 0 === s || t <= 0))
            for (i.SetUIActive(!1); this.dQS.length < t;)
            {
                var a = LguiUtil_1.LguiUtil.CopyItem(i, s);
                if (void 0 === a) break;
                a.SetUIActive(!1);
                this.dQS.push(a)
            }
    }
    mQS()
    {
        if (void 0 !== this.MyItemData)
        {
            var i = this.MyItemData.PanelPosList;
            for (let t = 0; t < this.dQS.length; t++)
            {
                var s = t < i.length;
                this.dQS[t].SetUIActive(s), s && (s = i[t]; this.dQS[t].SetUIRelativeLocation(new UE.Vector(s.ColIndex * this.OutGridSize, -s.RowIndex * this.OutGridSize, 0)))
            }
        }
    }
    RefreshWeaponQualityFx()
    {
        this.RefreshQualityFx(this.GetItem(21); this.GetItem(22); this.GetUiNiagara(26))
    }
    lOM()
    {
        this.GetItem(21)?.SetUIActive(!1);
        this.GetItem(22)?.SetUIActive(!1);
        this.GetUiNiagara(26)?.SetUIActive(!1)
    }
}
exports.DangoBrawlOutBackpackBagItem = DangoBrawlOutBackpackBagItem;
//# sourceMappingURL=DangoBrawlOutBackpackBagItem.js.map
