"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionNewRecommendPreviewView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
ButtonItem_1 = require("../../../../../Common/Button/ButtonItem");
CommonComponentDefine_1 = require("../../../../../Common/CommonComponentDefine");
GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew");
VisionEquipGroupModel_1 = require("../../../../PhantomBattle/VisionEquipGroupModel");
VisionAssembleSuitItem_1 = require("../../VisionAssemble/VisionAssembleSuitItem");
VisionNewRecommendPreviewAttrItem_1 = require("./VisionNewRecommendPreviewAttrItem");
VisionNewRecommendPreviewEquipItem_1 = require("./VisionNewRecommendPreviewEquipItem");
VisionNewRecommendPreviewTopItem_1 = require("./VisionNewRecommendPreviewTopItem");
class VisionNewRecommendPreviewView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.OpenParam = void 0;
        this.Qyi = void 0;
        this.fty = void 0;
        this.Cty = void 0;
        this.pty = void 0;
        this.vty = void 0;
        this.nvt = void 0;
        this.yty = void 0;
        this.Sty = void 0;
        this.Mty = void 0;
        this.Ety = !1;
        this.Ity = !1;
        this.ETy = void 0;
        this.Usa = () =>
        {
            this.CloseMe()
        };
        this.G1o = () => new VisionNewRecommendPreviewAttrItem_1.VisionNewRecommendPreviewAttrItem;
        this.dP_ = (e, i) =>
        {
            var t = i.GetPriority();
            r = e.GetPriority();
            o = 0 !== t;
            s = 0 !== r;
            return o && s ? t === r ? (i.IfPercentage ? 0 : 1) - (e.IfPercentage ? 0 : 1) : t - r : o ? -1 : s ? 1 : i.GetId() - e.GetId()
        };
        this.OnClickApplyBtn = () =>
        {
            this.OpenParam.Proxy.GetCurrentSelectRecommendInfo() && ControllerHolder_1.ControllerHolder.PhantomBattleController.ApplyRecommendEquip(this.OpenParam.Proxy.CurrentSelectRoleId; this.Mty, () =>
            {
                this.CloseMe();
                this.OpenParam.OnApplySuccess?.()
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIScrollViewWithScrollbarComponent], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIButtonComponent], [12, UE.UIItem]];
        this.BtnBindInfo = [[11;
this.Usa]]
    }
    async OnBeforeStartAsync()
    {
        this.Fq();
        this.U3e();
        this.Tty();
        var e = [];
        this.fty = new VisionNewRecommendPreviewEquipItem_1.VisionNewRecommendPreviewEquipItem, e.push(this.fty.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()));
        this.Cty = new VisionNewRecommendPreviewEquipItem_1.VisionNewRecommendPreviewEquipItem, e.push(this.Cty.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()));
        this.pty = new VisionNewRecommendPreviewTopItem_1.VisionNewRecommendPreviewTopItem, e.push(this.pty.CreateThenShowByActorAsync(this.GetItem(5).GetOwner()));
        this.vty = new VisionNewRecommendPreviewTopItem_1.VisionNewRecommendPreviewTopItem, e.push(this.vty.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())), await Promise.all(e);
        this.U5t();
        this.Rty();
        this.wty();
        this.Lty();
        this.bty();
        this.Ml_();
        this.X6d()
    }
    Fq()
    {
        this.Sty = Array.from(ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(this.OpenParam.Proxy.CurrentSelectRoleId).GetIncrIdList());
        this.Mty = ModelManager_1.ModelManager.VisionRecommendModel.GetRecommendEquipUniqueIdListNew(this.OpenParam.Proxy.CurrentSelectRoleId; this.OpenParam.Proxy.CurrentSelectFirstVisionMonsterId; this.OpenParam.Proxy.GetCurrentSelectRecommendInfo());
        this.Ity = this.Sty.every(e => 0 === e) && this.Mty.every(e => 0 === e);
        this.Ety = this.Pty(this.Sty; this.Mty);
        this.ETy = this.xty(this.OpenParam.Proxy.CurrentSelectRoleId)
    }
    Pty(e, i)
    {
        if (e[0] !== i[0]) return !1;
        var t = e.slice(1).sort((e, i) => e - i);
        r = i.slice(1).sort((e, i) => e - i);
        for (let e = 0; e < t.length; e++)
            if (t[e] !== r[e]) return !1;
        return !0
    }
    X6d()
    {
        this.yty = new ButtonItem_1.ButtonItem(this.GetItem(10));
        this.Ity ? (this.yty?.SetActive(!1); this.GetButton(11).RootUIComp.SetUIActive(!0)) : this.Ety ? (this.yty.SetEnableClick(!1); this.yty.TrySetLocalTextNew("PhantomRecommend_Tips05")) : (this.yty.SetEnableClick(!0); this.yty.TrySetLocalTextNew("PhantomRecommend_Button05"); this.yty.SetFunction(this.OnClickApplyBtn))
    }
    U3e()
    {
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.Qyi.SetCloseCallBack(this.Usa);
        this.Qyi.SetHelpBtnActive(!1)
    }
    Tty()
    {
        this.nvt = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7); this.G1o)
    }
    U5t()
    {
        var e = this.D9y();
        e && (this.lyl(e); this.tje(e))
    }
    D9y()
    {
        var e = this.OpenParam.Proxy.CurrentSelectRoleId;
        i = ModelManager_1.ModelManager.RoleSkinModel?.GetRoleSkinDataByRoleId(e);
        return i ? i.GetRoleSkinConfig() : (i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e)) ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(i.SkinId) : void 0
    }
    lyl(e)
    {
        var i = ConfigManager_1.ConfigManager.ComponentConfig.GetRoleSkinConfigParam("RoleIcon1");
        i && this.SetTextureByPath(e[i]; this.GetTexture(1))
    }
    tje(e)
    {
        this.GetText(2)?.SetText(ConfigManager_1.ConfigManager.RoleConfig.GetRoleName(e.Name))
    }
    Rty()
    {
        var e = this.Aty();
        this.fty?.Update(e)
    }
    Aty()
    {
        var i = [void 0, void 0, void 0, void 0, void 0];
        for (let e = 0; e < 5; e++)
        {
            var t;
            r = ModelManager_1.ModelManager.PhantomBattleModel.GetRoleIndexPhantomId(this.OpenParam.Proxy.CurrentSelectRoleId, e);
            r && (t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(r)) && (i[e] = {
                PhantomId: t.GetConfigId(!0),
                FetterGroupId: t.GetFetterGroupId(),
                Cost: t.GetCost(),
                UniqueId: r,
                Level: t.GetPhantomLevel()
            })
        }
        return i
    }
    wty()
    {
        var e = this.Dty();
        this.Cty?.Update(e)
    }
    Dty()
    {
        if (!this.OpenParam.Proxy.GetCurrentSelectRecommendInfo()) return [];
        var e = [];
        for (const t of this.Mty)
        {
            var i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(t);
            i && e.push(
            {
                PhantomId: i.GetConfigId(!0),
                FetterGroupId: i.GetFetterGroupId(),
                Cost: i.GetCost(),
                UniqueId: t,
                Level: i.GetPhantomLevel()
            })
        }
        return e
    }
    Lty()
    {
        this.pty?.Refresh(this.Uty(!1))
    }
    bty()
    {
        this.vty?.Refresh(this.Uty(!0))
    }
    xty(e)
    {
        var i = new Set;
        e = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleAllAttrRecommendInfo(e);
        if (e)
            for (const t of e.values())
            {
                for (const r of t.GetMainAttrRecommendInfo()) i.add(r.GetAttrId());
                for (const o of t.GetSubAttrRecommendInfo()) i.add(o.GetAttrId())
            }
        return i
    }
    Uty(e)
    {
        var e = e ? this.Mty : this.Sty;
        i = [];
        for (const o of this.CP_(ModelManager_1.ModelManager.VisionEquipGroupModel.GetVisionFetterDataByIncIdList(e)))
        {
            var t = new VisionAssembleSuitItem_1.VisionAssembleSuitItemData;
            t.Phrase(o), i.push(t)
        }
        let r = 0;
        for (const s of e) r += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(s)?.GetCost() ?? 0;
        return {
            Cost: r,
            SuitList: i
        }
    }
    CP_(e)
    {
        var i = new Array;
        t = new Map;
        for (const r of e) t.set(r.FetterGroupId, r);
        for (const o of t.values()) i.push(o);
        return i
    }
    Ml_()
    {
        var e = this.Bty();
        i = 0 < e.length;
        this.GetScrollViewWithScrollbar(7).RootUIComp.SetUIActive(i);
        this.GetItem(12).SetUIActive(!i);
        this.nvt?.RefreshByData(e)
    }
    Bty()
    {
        var e = this.tl_(this.Sty);
        i = this.tl_(this.Mty);
        return this.rl_(i, e), i.sort(this.dP_)
    }
    tl_(i)
    {
        var t = this.ETy;
        r = new Array;
        o = i.length;
        for (let e = 0; e < o; e++)
        {
            var s = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(i[e]);
            if (s)
            {
                for (const v of s.GetPhantomMainProp())
                {
                    var n;
                    a = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomMainPropertyItemId(v.Yws);
                    h = a.AddType === CommonComponentDefine_1.RATIO;
                    let e = !1;
                    for (const d of r)
                        if (d.AttrId === a.PropId && d.IfPercentage === h)
                        {
                            d.CurrentValue += v.e5n;
                            e = !0;
                            break
                        } e || ((n = new VisionEquipGroupModel_1.VisionAssembleAttrData).AttrId = a.PropId; n.IfPercentage = h, n.CurrentValue += v.e5n; n.IsHighLight = t.has(a.PropId), r.push(n))
                }
                for (const p of s.GetPhantomSubProp())
                {
                    var _;
                    m = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(p.Yws);
                    u = m.AddType === CommonComponentDefine_1.RATIO;
                    let e = !1;
                    for (const l of r)
                        if (l.AttrId === m.PropId && l.IfPercentage === u)
                        {
                            l.CurrentValue += p.e5n;
                            e = !0;
                            break
                        } e || ((_ = new VisionEquipGroupModel_1.VisionAssembleAttrData).AttrId = m.PropId; _.IfPercentage = u, _.CurrentValue += p.e5n; _.IsHighLight = t.has(m.PropId), r.push(_))
                }
            }
        }
        return r
    }
    rl_(t, r)
    {
        var e = r.length;
        for (let i = 0; i < e; i++)
        {
            var o;
            s = r[i];
            let e = !1;
            for (const n of t)
                if (n.AttrId === s.AttrId && n.IfPercentage === s.IfPercentage)
                {
                    n.CompareValue = s.CurrentValue;
                    e = !0;
                    break
                } e || ((o = new VisionEquipGroupModel_1.VisionAssembleAttrData).AttrId = s.AttrId; o.IfPercentage = s.IfPercentage; o.CompareValue = s.CurrentValue; o.CompareMode = !0, t.push(o))
        }
    }
}
exports.VisionNewRecommendPreviewView = VisionNewRecommendPreviewView;
//# sourceMappingURL=VisionNewRecommendPreviewView.js.map
