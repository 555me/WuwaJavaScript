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
        this.p2M = void 0;
        this.v2M = 0;
        this.y2M = 0;
        this.S2M = 0;
        this.M2M = 0;
        this.E2M = 0;
        this.I2M = void 0;
        this.K1E = !1;
        this.R2M = t =>
        {
            this.M2M <= 0 || (0 < this.E2M ? (t = Math.min(t; this.E2M); this.S2M += t; this.M2M += t; this.E2M -= t) : this.w2M())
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
        this.WSy()
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.KSy()
    }
    RegisterFightingTickCallback()
    {
        void 0 === this.p2M && (this.L2M(); this.p2M = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.RegisterFightingTickCallback(this.R2M, DangoBrawlBattleBackpackItem.P2M))
    }
    UnregisterFightingTickCallback()
    {
        void 0 !== this.p2M && (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.UnregisterFightingTickCallback(this.p2M); this.p2M = void 0; this.L2M())
    }
    L2M()
    {
        this.S2M = 0;
        this.M2M = 0;
        this.E2M = 0;
        this.I2M = void 0;
        this.K1E = !1;
        this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl, DangoBrawlBattleBackpackItem.b2M);
        this.GetUiNiagara(20)?.SetUIActive(!1)
    }
    D2M(t)
    {
        return this.v2M + (this.y2M - this.v2M) * t
    }
    RefreshOnCdChange(t)
    {
        var a = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.FightingClock;
        this.S2M = a?.FightingElapsed ?? 0;
        this.M2M = t;
        this.E2M = 0;
        this.K1E = !1;
        this.w2M()
    }
    OnWeaponStop(t)
    {
        t <= 0 || (this.E2M += t)
    }
    TryGetCdSnapshot()
    {
        if (!(this.M2M <= 0) || this.K1E) return {
            StartMs: this.S2M,
            ReadyMs: this.M2M,
            FreezeRemainMs: this.E2M,
            IsTriggerLimit: this.K1E
        }
    }
    ApplyCdSnapshot(t)
    {
        t.ReadyMs <= 0 && !t.IsTriggerLimit || (this.S2M = t.StartMs; this.M2M = t.ReadyMs; this.E2M = t.FreezeRemainMs; this.K1E = t.IsTriggerLimit; this.w2M(!0))
    }
    OnItemEffectShow(a)
    {
        this.SequencePlayer?.StopPrevSequence(!1, !0);
        var i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.ItemData.MyConfigId);
        if (void 0 !== i)
        {
            var e = i.UIAnimShowType === DangoBrawlDefine_1.EDangoBrawlUIItemAnimType.Grayable;
            a = (this.K1E = e && a.IsTriggerLimit, i.UIAnimSeqName);
            let t = !1;
            a && (this.SequencePlayer?.PlayOrReplaySequenceByName(a); t = !0), t ? (this.I2M = a; this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl, DangoBrawlBattleBackpackItem.b2M)) : e && (a = this.K1E ? DangoBrawlBattleBackpackItem.A2M : DangoBrawlBattleBackpackItem.b2M; this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl, a));
            this.U2M(i)
        }
    }
    OnEndSequenceEvent(t)
    {
        this.B2M(t)
    }
    B2M(t)
    {
        void 0 !== this.I2M && this.I2M === t && (this.I2M = void 0; this.w2M())
    }
    U2M(s)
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
                        t && r.IsValid() && (i && (r.SetNiagaraVarVector("Mesh_size", new UE.Vector(n * DangoBrawlBattleBackpackItem.x2M, o * DangoBrawlBattleBackpackItem.k2M, 0)), 0 !== e) && (r.SetNiagaraVarFloat("Location_R", n * DangoBrawlBattleBackpackItem.G2M); r.SetNiagaraVarFloat("Location_H", o * DangoBrawlBattleBackpackItem.O2M)); r.SetUIActive(!0), r.ActivateSystem(!0))
                    });
                    r.SetColor(a)
                }
                else r.SetUIActive(!1)
            }
    }
    w2M(a = !1)
    {
        if (void 0 !== this.I2M) this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl, DangoBrawlBattleBackpackItem.b2M);
        else if (this.K1E) this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl, DangoBrawlBattleBackpackItem.A2M);
        else if (!(0 < this.E2M) || a)
        {
            var a = (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.FightingClock)?.FightingElapsed ?? 0;
            i = this.M2M - this.S2M;
            let t = 0;
            i <= 0 ? t = 0 : (a = this.M2M - a) <= 0 ? (t = 0; this.M2M = 0) : t = a / i;
            this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl; this.D2M(1 - t))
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
        this.q2M();
        this.s1M();
        this.F2M(t);
        this.RefreshQualityFx(this.GetItem(21); this.GetItem(22); this.GetUiNiagara(26));
        this.L2M()
    }
    F2M(t)
    {
        this.v2M = 0;
        this.y2M = 1;
        var a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.ItemData.MyConfigId);
        void 0 === a || t < 0 || t >= a.CDMaskRange.length || 2 === (a = a.CDMaskRange[t]?.ArrayInt)?.length && (this.v2M = a[0] / 100; this.y2M = a[1] / 100)
    }
    s1M()
    {
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.ItemData.MyConfigId);
        this.GetItem(17)?.SetUIActive(!0 === t?.IsSpeItem)
    }
    WSy()
    {
        var t = this.GetDraggable(DangoBrawlItemViewBase_1.EBaseComponents.Dragable);
        void 0 !== t && (t.OnPointerUpCallBack.Bind(this.GFo), t.OnPointerCancelCallBack.Bind(this.GFo))
    }
    KSy()
    {
        var t = this.GetDraggable(DangoBrawlItemViewBase_1.EBaseComponents.Dragable);
        void 0 !== t && (t.OnPointerUpCallBack.Unbind(), t.OnPointerCancelCallBack.Unbind())
    }
    async q2M()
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
        this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.N2M, .25 * t)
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
}(exports.DangoBrawlBattleBackpackItem = DangoBrawlBattleBackpackItem).P2M = 50;
DangoBrawlBattleBackpackItem.A2M = -.2;
DangoBrawlBattleBackpackItem.b2M = 1.2;
DangoBrawlBattleBackpackItem.x2M = 15;
DangoBrawlBattleBackpackItem.k2M = 1.5;
DangoBrawlBattleBackpackItem.O2M = 50;
DangoBrawlBattleBackpackItem.G2M = 80;
DangoBrawlBattleBackpackItem.N2M = FNameUtil_1.FNameUtil.GetDynamicFName("Rotate");
DangoBrawlBattleBackpackItem.awl = FNameUtil_1.FNameUtil.GetDynamicFName("Progress");
//# sourceMappingURL=DangoBrawlBattleBackpackItem.js.map
