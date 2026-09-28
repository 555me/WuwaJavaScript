"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleBackpackItem = void 0;
const UE = require("ue");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
DangoBrawlDefine_1 = require("../../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
DangoBrawlUtil_1 = require("../../../Activity/ActivityContent/DangoBrawl/Util/DangoBrawlUtil");
DangoBrawlViewCost_1 = require("../../../Activity/ActivityContent/DangoBrawl/Views/Backpack/DangoBrawlViewCost");
DangoBrawlItemViewBase_1 = require("../../../Activity/ActivityContent/DangoBrawl/Views/DangoBrawlItemViewBase");
ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder");
class DangoBrawlBattleBackpackItem extends DangoBrawlItemViewBase_1.DangoBrawlItemViewBase
{
    constructor()
    {
        super(...arguments);
        this.gkv = void 0;
        this.OnClickItem = void 0;
        this.WnM = void 0;
        this.KnM = 0;
        this.QnM = 0;
        this.XnM = 0;
        this.YnM = 0;
        this.znM = 0;
        this.JnM = void 0;
        this.nwM = !1;
        this.esM = t =>
        {
            this.YnM <= 0 || (0 < this.znM ? (t = Math.min(t; this.znM); this.XnM += t; this.YnM += t; this.znM -= t) : this.tsM())
        };
        this.RefreshOnCDChange = t =>
        {
            this.RefreshOnCdChange(t)
        };
        this.GFo = () =>
        {
            void 0 !== this.ItemData && this.OnClickItem?.(this)
        }
    }
    get MyItemData()
    {
        return this.ItemData
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([16, UE.UIItem]);
        this.ComponentRegisterInfos.push([11, UE.UIItem]);
        this.ComponentRegisterInfos.push([17, UE.UIItem]);
        this.ComponentRegisterInfos.push([19, UE.UINiagara]);
        this.ComponentRegisterInfos.push([20, UE.UINiagara]);
        this.ComponentRegisterInfos.push([21, UE.UIItem]);
        this.ComponentRegisterInfos.push([22, UE.UIItem]);
        this.ComponentRegisterInfos.push([18, UE.UITexture]);
        this.ComponentRegisterInfos.push([24, UE.UITexture]);
        this.ComponentRegisterInfos.push([26, UE.UINiagara])
    }
    OnStart()
    {
        super.OnStart();
        this.GetItem(DangoBrawlItemViewBase_1.EBaseComponents.PnlFrame)?.SetUIActive(!1);
        this.GetItem(DangoBrawlItemViewBase_1.EBaseComponents.Toggle)?.SetUIActive(!1);
        this.m0y()
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.g0y()
    }
    RegisterFightingTickCallback()
    {
        void 0 === this.WnM && (this.isM(); this.WnM = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.RegisterFightingTickCallback(this.esM, DangoBrawlBattleBackpackItem.rsM))
    }
    UnregisterFightingTickCallback()
    {
        void 0 !== this.WnM && (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.UnregisterFightingTickCallback(this.WnM); this.WnM = void 0; this.isM())
    }
    isM()
    {
        this.XnM = 0;
        this.YnM = 0;
        this.znM = 0;
        this.JnM = void 0;
        this.nwM = !1;
        this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl, DangoBrawlBattleBackpackItem.osM);
        this.GetUiNiagara(20)?.SetUIActive(!1)
    }
    nsM(t)
    {
        return this.KnM + (this.QnM - this.KnM) * t
    }
    RefreshOnCdChange(t)
    {
        var a = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.FightingClock;
        this.XnM = a?.FightingElapsed ?? 0;
        this.YnM = t;
        this.znM = 0;
        this.nwM = !1;
        this.tsM()
    }
    OnWeaponStop(t)
    {
        t <= 0 || (this.znM += t)
    }
    TryGetCdSnapshot()
    {
        if (!(this.YnM <= 0) || this.nwM) return {
            StartMs: this.XnM,
            ReadyMs: this.YnM,
            FreezeRemainMs: this.znM,
            IsTriggerLimit: this.nwM
        }
    }
    ApplyCdSnapshot(t)
    {
        t.ReadyMs <= 0 && !t.IsTriggerLimit || (this.XnM = t.StartMs; this.YnM = t.ReadyMs; this.znM = t.FreezeRemainMs; this.nwM = t.IsTriggerLimit; this.tsM(!0))
    }
    OnItemEffectShow(a)
    {
        this.SequencePlayer?.StopPrevSequence(!1, !0);
        var i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.ItemData.MyConfigId);
        if (void 0 !== i)
        {
            var e = i.UIAnimShowType === DangoBrawlDefine_1.EDangoBrawlUIItemAnimType.Grayable;
            a = (this.nwM = e && a.IsTriggerLimit, i.UIAnimSeqName);
            let t = !1;
            a && (this.SequencePlayer?.PlayOrReplaySequenceByName(a); t = !0), t ? (this.JnM = a; this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl, DangoBrawlBattleBackpackItem.osM)) : e && (a = this.nwM ? DangoBrawlBattleBackpackItem.ssM : DangoBrawlBattleBackpackItem.osM; this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl, a));
            this.asM(i)
        }
    }
    OnEndSequenceEvent(t)
    {
        this.hsM(t)
    }
    hsM(t)
    {
        void 0 !== this.JnM && this.JnM === t && (this.JnM = void 0; this.tsM())
    }
    asM(s)
    {
        const r = this.GetUiNiagara(20);
        if (void 0 !== r)
            if (0 !== s.UINiagaraType) r.SetUIActive(!1);
            else
            {
                let t = void 0;
                a = UE.Color.FromHex("FFFFFFFF");
                i = !1;
                e = 0;
                var h;
                if (e = s.UINiagaraPath ? (t = s.UINiagaraPath; a = UE.Color.FromHex("FFFFFFFF"); i = !1, 0) : (s = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemQualityConfigById(s.Quality); t = s?.UINiagaraPath; h = s?.UINiagaraColor; a = h ? UE.Color.FromHex(h) : UE.Color.FromHex("FFFFFFFF"); i = !0, s?.UINiagaraSize ?? 0), t)
                {
                    r.SetUIActive(!1);
                    const
                    {
                        RowSize: o,
                        ColSize: n
                    } = DangoBrawlUtil_1.DangoBrawlUtil.GetBoundSize(DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(this.ItemData.MyConfigId, DangoBrawlDefine_1.EDangoBrawlRotate.Direction0));
                    this.SetNiagaraSystemByPath(t, r; t =>
                    {
                        t && r.IsValid() && (i && (r.SetNiagaraVarVector("Mesh_size", new UE.Vector(n * DangoBrawlBattleBackpackItem.lsM, o * DangoBrawlBattleBackpackItem._sM, 0)), 0 !== e) && (r.SetNiagaraVarFloat("Location_R", n * DangoBrawlBattleBackpackItem.usM); r.SetNiagaraVarFloat("Location_H", o * DangoBrawlBattleBackpackItem.csM)); r.SetUIActive(!0), r.ActivateSystem(!0))
                    });
                    r.SetColor(a)
                }
                else r.SetUIActive(!1)
            }
    }
    tsM(a = !1)
    {
        if (void 0 !== this.JnM) this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl, DangoBrawlBattleBackpackItem.osM);
        else if (this.nwM) this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl, DangoBrawlBattleBackpackItem.ssM);
        else if (!(0 < this.znM) || a)
        {
            var a = (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.FightingClock)?.FightingElapsed ?? 0;
            i = this.YnM - this.XnM;
            let t = 0;
            i <= 0 ? t = 0 : (a = this.YnM - a) <= 0 ? (t = 0; this.YnM = 0) : t = a / i;
            this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl; this.nsM(1 - t))
        }
    }
    RefreshOnShow(t)
    {
        this.RootItem?.SetUIActive(!0);
        this.SequencePlayer?.StopPrevSequence(!1, !0);
        var a = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData;
        void 0 !== a && (this.BindData(a, t, DangoBrawlDefine_1.DangoBrawlConst.GridSize); this.RefreshView())
    }
    BindData(t, a; i = 0)
    {
        super.BindData(t, a, i)
    }
    RefreshView()
    {
        var t = this.MyItemData?.MyRotation ?? DangoBrawlDefine_1.EDangoBrawlRotate.Direction0;
        this.RefreshIcon();
        this.RefreshBoundSize(t);
        this.RefreshRotation(t);
        this.RefreshShadow(t);
        this.RefreshPosition();
        this.dsM();
        this.bGS();
        this.msM(t);
        this.RefreshQualityFx(this.GetItem(21); this.GetItem(22); this.GetUiNiagara(26));
        this.isM()
    }
    msM(t)
    {
        this.KnM = 0;
        this.QnM = 1;
        var a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.ItemData.MyConfigId);
        void 0 === a || t < 0 || t >= a.CDMaskRange.length || 2 === (a = a.CDMaskRange[t]?.ArrayInt)?.length && (this.KnM = a[0] / 100; this.QnM = a[1] / 100)
    }
    bGS()
    {
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.ItemData.MyConfigId);
        this.GetItem(17)?.SetUIActive(!0 === t?.IsSpeItem)
    }
    m0y()
    {
        var t = this.GetDraggable(DangoBrawlItemViewBase_1.EBaseComponents.Dragable);
        void 0 !== t && (t.OnPointerUpCallBack.Bind(this.GFo), t.OnPointerCancelCallBack.Bind(this.GFo))
    }
    g0y()
    {
        var t = this.GetDraggable(DangoBrawlItemViewBase_1.EBaseComponents.Dragable);
        void 0 !== t && (t.OnPointerUpCallBack.Unbind(), t.OnPointerCancelCallBack.Unbind())
    }
    async dsM()
    {
        if (void 0 !== this.ItemData)
        {
            if (void 0 === this.gkv)
            {
                var t = this.GetItem(11);
                if (void 0 === t || void 0 === t.GetOwner()) return;
                this.gkv = new DangoBrawlViewCost_1.DangoBrawlViewCost, await this.gkv.CreateThenShowByActorAsync(t.GetOwner())
            }
            this.gkv?.BindData(this.ItemData.MyConfigId)
        }
    }
    RefreshRotation(t)
    {
        this.ApplyRotationToPnlRotate(t);
        this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.gsM, .25 * t)
    }
    GetIconScale(t)
    {
        return t.IconBattleScale
    }
    CollectIconTextures(t)
    {
        super.CollectIconTextures(t);
        var a = this.GetTexture(18);
        a = (void 0 !== a && t.push(a); this.GetTexture(24));
        void 0 !== a && t.push(a)
    }
    GetCenterItem()
    {
        return this.RootItem
    }
}(exports.DangoBrawlBattleBackpackItem = DangoBrawlBattleBackpackItem).rsM = 50;
DangoBrawlBattleBackpackItem.ssM = -.2;
DangoBrawlBattleBackpackItem.osM = 1.2;
DangoBrawlBattleBackpackItem.lsM = 15;
DangoBrawlBattleBackpackItem._sM = 1.5;
DangoBrawlBattleBackpackItem.csM = 50;
DangoBrawlBattleBackpackItem.usM = 80;
DangoBrawlBattleBackpackItem.gsM = FNameUtil_1.FNameUtil.GetDynamicFName("Rotate");
DangoBrawlBattleBackpackItem.awl = FNameUtil_1.FNameUtil.GetDynamicFName("Progress");
//# sourceMappingURL=DangoBrawlBattleBackpackItem.js.map
