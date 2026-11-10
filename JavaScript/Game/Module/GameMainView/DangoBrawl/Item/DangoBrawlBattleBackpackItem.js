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
        this.mMM = void 0;
        this.gMM = 0;
        this.fMM = 0;
        this.CMM = 0;
        this.pMM = 0;
        this.vMM = 0;
        this.yMM = void 0;
        this.T7M = !1;
        this.MMM = t =>
        {
            this.pMM <= 0 || (0 < this.vMM ? (t = Math.min(t; this.vMM); this.CMM += t; this.pMM += t; this.vMM -= t) : this.EMM())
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
        void 0 === this.mMM && (this.IMM(); this.mMM = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.RegisterFightingTickCallback(this.MMM, DangoBrawlBattleBackpackItem.TMM))
    }
    UnregisterFightingTickCallback()
    {
        void 0 !== this.mMM && (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.UnregisterFightingTickCallback(this.mMM); this.mMM = void 0; this.IMM())
    }
    IMM()
    {
        this.CMM = 0;
        this.pMM = 0;
        this.vMM = 0;
        this.yMM = void 0;
        this.T7M = !1;
        this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl, DangoBrawlBattleBackpackItem.RMM);
        this.GetUiNiagara(20)?.SetUIActive(!1)
    }
    wMM(t)
    {
        return this.gMM + (this.fMM - this.gMM) * t
    }
    RefreshOnCdChange(t)
    {
        var a = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.FightingClock;
        this.CMM = a?.FightingElapsed ?? 0;
        this.pMM = t;
        this.vMM = 0;
        this.T7M = !1;
        this.EMM()
    }
    OnWeaponStop(t)
    {
        t <= 0 || (this.vMM += t)
    }
    TryGetCdSnapshot()
    {
        if (!(this.pMM <= 0) || this.T7M) return {
            StartMs: this.CMM,
            ReadyMs: this.pMM,
            FreezeRemainMs: this.vMM,
            IsTriggerLimit: this.T7M
        }
    }
    ApplyCdSnapshot(t)
    {
        t.ReadyMs <= 0 && !t.IsTriggerLimit || (this.CMM = t.StartMs; this.pMM = t.ReadyMs; this.vMM = t.FreezeRemainMs; this.T7M = t.IsTriggerLimit; this.EMM(!0))
    }
    OnItemEffectShow(a)
    {
        this.SequencePlayer?.StopPrevSequence(!1, !0);
        var i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.ItemData.MyConfigId);
        if (void 0 !== i)
        {
            var e = i.UIAnimShowType === DangoBrawlDefine_1.EDangoBrawlUIItemAnimType.Grayable;
            a = (this.T7M = e && a.IsTriggerLimit, i.UIAnimSeqName);
            let t = !1;
            a && (this.SequencePlayer?.PlayOrReplaySequenceByName(a); t = !0), t ? (this.yMM = a; this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl, DangoBrawlBattleBackpackItem.RMM)) : e && (a = this.T7M ? DangoBrawlBattleBackpackItem.LMM : DangoBrawlBattleBackpackItem.RMM; this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl, a));
            this.PMM(i)
        }
    }
    OnEndSequenceEvent(t)
    {
        this.bMM(t)
    }
    bMM(t)
    {
        void 0 !== this.yMM && this.yMM === t && (this.yMM = void 0; this.EMM())
    }
    PMM(s)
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
                        t && r.IsValid() && (i && (r.SetNiagaraVarVector("Mesh_size", new UE.Vector(n * DangoBrawlBattleBackpackItem.DMM, o * DangoBrawlBattleBackpackItem.AMM, 0)), 0 !== e) && (r.SetNiagaraVarFloat("Location_R", n * DangoBrawlBattleBackpackItem.UMM); r.SetNiagaraVarFloat("Location_H", o * DangoBrawlBattleBackpackItem.BMM)); r.SetUIActive(!0), r.ActivateSystem(!0))
                    });
                    r.SetColor(a)
                }
                else r.SetUIActive(!1)
            }
    }
    EMM(a = !1)
    {
        if (void 0 !== this.yMM) this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl, DangoBrawlBattleBackpackItem.RMM);
        else if (this.T7M) this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl, DangoBrawlBattleBackpackItem.LMM);
        else if (!(0 < this.vMM) || a)
        {
            var a = (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.FightingClock)?.FightingElapsed ?? 0;
            i = this.pMM - this.CMM;
            let t = 0;
            i <= 0 ? t = 0 : (a = this.pMM - a) <= 0 ? (t = 0; this.pMM = 0) : t = a / i;
            this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.awl; this.wMM(1 - t))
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
        this.xMM();
        this.rXS();
        this.kMM(t);
        this.RefreshQualityFx(this.GetItem(21); this.GetItem(22); this.GetUiNiagara(26));
        this.IMM()
    }
    kMM(t)
    {
        this.gMM = 0;
        this.fMM = 1;
        var a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.ItemData.MyConfigId);
        void 0 === a || t < 0 || t >= a.CDMaskRange.length || 2 === (a = a.CDMaskRange[t]?.ArrayInt)?.length && (this.gMM = a[0] / 100; this.fMM = a[1] / 100)
    }
    rXS()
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
    async xMM()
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
        this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)?.SetCustomMaterialScalarParameter(DangoBrawlBattleBackpackItem.GMM, .25 * t)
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
}(exports.DangoBrawlBattleBackpackItem = DangoBrawlBattleBackpackItem).TMM = 50;
DangoBrawlBattleBackpackItem.LMM = -.2;
DangoBrawlBattleBackpackItem.RMM = 1.2;
DangoBrawlBattleBackpackItem.DMM = 15;
DangoBrawlBattleBackpackItem.AMM = 1.5;
DangoBrawlBattleBackpackItem.BMM = 50;
DangoBrawlBattleBackpackItem.UMM = 80;
DangoBrawlBattleBackpackItem.GMM = FNameUtil_1.FNameUtil.GetDynamicFName("Rotate");
DangoBrawlBattleBackpackItem.awl = FNameUtil_1.FNameUtil.GetDynamicFName("Progress");
//# sourceMappingURL=DangoBrawlBattleBackpackItem.js.map
