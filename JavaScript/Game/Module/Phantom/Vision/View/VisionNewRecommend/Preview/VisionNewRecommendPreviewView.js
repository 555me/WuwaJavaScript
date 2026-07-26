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
UiSceneManager_1 = require("../../../../../UiComponent/UiSceneManager");
RoleViewViewModel_1 = require("../../../../../RoleUi/View/ViewData/RoleViewViewModel");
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
        this.k5v = void 0;
        this.G5v = void 0;
        this.q5v = void 0;
        this.O5v = void 0;
        this.nvt = void 0;
        this.F5v = void 0;
        this.yil = void 0;
        this.N5v = void 0;
        this.V5v = void 0;
        this.H5v = !1;
        this.j5v = !1;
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
            this.OpenParam.Proxy.GetCurrentSelectRecommendInfo() && ControllerHolder_1.ControllerHolder.PhantomBattleController.ApplyRecommendEquip(this.OpenParam.Proxy.CurrentSelectRoleId; this.V5v, () =>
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
        var e = [];
        this.k5v = new VisionNewRecommendPreviewEquipItem_1.VisionNewRecommendPreviewEquipItem, e.push(this.k5v.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()));
        this.G5v = new VisionNewRecommendPreviewEquipItem_1.VisionNewRecommendPreviewEquipItem, e.push(this.G5v.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()));
        this.q5v = new VisionNewRecommendPreviewTopItem_1.VisionNewRecommendPreviewTopItem, e.push(this.q5v.CreateThenShowByActorAsync(this.GetItem(5).GetOwner()));
        this.O5v = new VisionNewRecommendPreviewTopItem_1.VisionNewRecommendPreviewTopItem, e.push(this.O5v.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())), await Promise.all(e)
    }
    OnHandlePostLoadScene(e)
    {
        var i;
        this.SceneLoaded && !UiSceneManager_1.UiSceneManager.HasRoleSystemRoleActor() && (i = this.OpenParam.Proxy.CurrentSelectRoleId; this.yil = new RoleViewViewModel_1.RoleViewViewModel(i, !0); this.yil.HandleLoadScene())
    }
    OnHandleReleaseScene()
    {
        this.Vhv()
    }
    Vhv()
    {
        this.yil && this.yil.HandleReleaseScene();
        this.yil = void 0
    }
    OnBeforeDestroy()
    {
        this.Vhv()
    }
    OnStart()
    {
        this.Fq();
        this.U3e();
        this.$5v();
        this.U5t();
        this.W5v();
        this.K5v();
        this.Q5v();
        this.X5v();
        this.Ml_();
        this.X6d()
    }
    Fq()
    {
        this.N5v = Array.from(ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(this.OpenParam.Proxy.CurrentSelectRoleId).GetIncrIdList());
        this.V5v = ModelManager_1.ModelManager.VisionRecommendModel.GetRecommendEquipUniqueIdListNew(this.OpenParam.Proxy.CurrentSelectRoleId; this.OpenParam.Proxy.CurrentSelectFirstVisionMonsterId; this.OpenParam.Proxy.GetCurrentSelectRecommendInfo());
        this.j5v = 0 === this.N5v.length && 0 === this.V5v.length;
        this.H5v = this.Y5v(this.N5v; this.V5v)
    }
    Y5v(i, t)
    {
        if (i.length !== t.length) return !1;
        for (let e = 0; e < i.length; e++)
            if (i[e] !== t[e]) return !1;
        return !0
    }
    X6d()
    {
        this.j5v ? (this.F5v?.SetActive(!1); this.GetButton(11).RootUIComp.SetUIActive(!0)) : (this.F5v = new ButtonItem_1.ButtonItem(this.GetItem(10)); this.H5v ? (this.F5v.SetEnableClick(!1); this.F5v.TrySetLocalTextNew("PhantomRecommend_Tips05")) : (this.F5v.SetEnableClick(!0); this.F5v.TrySetLocalTextNew("PhantomRecommend_Button05"); this.F5v.SetFunction(this.OnClickApplyBtn)))
    }
    U3e()
    {
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.Qyi.SetCloseCallBack(this.Usa);
        this.Qyi.SetHelpBtnActive(!1)
    }
    $5v()
    {
        this.nvt = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7); this.G1o)
    }
    U5t()
    {
        this.lyl();
        this.tje()
    }
    lyl()
    {
        var e;
        i = ModelManager_1.ModelManager.RoleSkinModel?.GetRoleSkinDataByRoleId(this.OpenParam.Proxy.CurrentSelectRoleId);
        i && (i = i.GetRoleSkinConfig()) && (e = ConfigManager_1.ConfigManager.ComponentConfig.GetRoleSkinConfigParam("RoleIcon1")) && this.SetTextureByPath(i[e]; this.GetTexture(1))
    }
    tje()
    {
        var e = ModelManager_1.ModelManager.RoleSkinModel?.GetRoleSkinDataByRoleId(this.OpenParam.Proxy.CurrentSelectRoleId);
        e && (e = e.GetRoleSkinConfig()) && this.GetText(2)?.SetText(ConfigManager_1.ConfigManager.RoleConfig.GetRoleName(e.Name))
    }
    W5v()
    {
        var e = this.z5v();
        this.k5v?.Update(e)
    }
    z5v()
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
                UniqueId: r
            })
        }
        return i
    }
    K5v()
    {
        var e = this.J5v();
        this.G5v?.Update(e)
    }
    J5v()
    {
        if (!this.OpenParam.Proxy.GetCurrentSelectRecommendInfo()) return [];
        var e = [];
        for (const t of this.V5v)
        {
            var i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(t);
            i && e.push(
            {
                PhantomId: i.GetConfigId(!0),
                FetterGroupId: i.GetFetterGroupId(),
                Cost: i.GetCost(),
                UniqueId: t
            })
        }
        return e
    }
    Q5v()
    {
        this.q5v?.Refresh(this.Z5v(!1))
    }
    X5v()
    {
        this.O5v?.Refresh(this.Z5v(!0))
    }
    e6v(e)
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
    Z5v(e)
    {
        var e = e ? this.V5v : this.N5v;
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
        var e = this.t6v();
        i = 0 < e.length;
        this.GetScrollViewWithScrollbar(7).RootUIComp.SetUIActive(i);
        this.GetItem(12).SetUIActive(!i);
        this.nvt?.RefreshByData(e)
    }
    t6v()
    {
        var e = this.tl_(this.N5v);
        i = this.tl_(this.V5v);
        return this.rl_(i, e), i.sort(this.dP_)
    }
    tl_(i)
    {
        var t = this.e6v(this.OpenParam.Proxy.CurrentSelectRoleId);
        r = new Array;
        o = i.length;
        for (let e = 0; e < o; e++)
        {
            var s = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(i[e]);
            if (s)
            {
                for (const d of s.GetPhantomMainProp())
                {
                    var n;
                    a = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomMainPropertyItemId(d.Yws);
                    h = a.AddType === CommonComponentDefine_1.RATIO;
                    let e = !1;
                    for (const l of r)
                        if (l.AttrId === a.PropId && l.IfPercentage === h)
                        {
                            l.CurrentValue += d.e5n;
                            e = !0;
                            break
                        } e || ((n = new VisionEquipGroupModel_1.VisionAssembleAttrData).AttrId = a.PropId; n.IfPercentage = h, n.CurrentValue += d.e5n; n.IsHighLight = t.has(a.PropId), r.push(n))
                }
                for (const v of s.GetPhantomSubProp())
                {
                    var _;
                    m = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(v.Yws);
                    u = m.AddType === CommonComponentDefine_1.RATIO;
                    let e = !1;
                    for (const p of r)
                        if (p.AttrId === m.PropId && p.IfPercentage === u)
                        {
                            p.CurrentValue += v.e5n;
                            e = !0;
                            break
                        } e || ((_ = new VisionEquipGroupModel_1.VisionAssembleAttrData).AttrId = m.PropId; _.IfPercentage = u, _.CurrentValue += v.e5n; _.IsHighLight = t.has(m.PropId), r.push(_))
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
