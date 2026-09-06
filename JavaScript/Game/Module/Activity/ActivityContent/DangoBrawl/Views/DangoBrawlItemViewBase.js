"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlItemViewBase = exports.EBaseComponents = void 0;
const UE = require("ue");
ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlBackpackItemData_1 = require("../Datas/DangoBrawlBackpackItemData");
DangoBrawlUtil_1 = require("../Util/DangoBrawlUtil");
var EBaseComponents;
! function (e)
{
    e[e.Dragable = 1] = "Dragable";
    e[e.Icon = 2] = "Icon";
    e[e.IconMask = 3] = "IconMask";
    e[e.PnlOffset = 4] = "PnlOffset";
    e[e.PnlRotate = 5] = "PnlRotate";
    e[e.PnlFrame = 6] = "PnlFrame";
    e[e.Toggle = 7] = "Toggle";
    e[e.ItemSellFx = 8] = "ItemSellFx"
}(EBaseComponents = exports.EBaseComponents || (exports.EBaseComponents = {}));
class DangoBrawlItemViewBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ActData = void 0;
        this.ItemData = void 0;
        this.GridSize = 0;
        this.Location = new UE.Vector(0, 0, 0);
        this.SequencePlayer = void 0;
        this.kqS = e =>
        {
            this.OnStartSequenceEvent(e)
        };
        this.GqS = e =>
        {
            this.OnEndSequenceEvent(e)
        };
        this.OqS = e =>
        {
            this.OnPointerEnter(e)
        };
        this.qqS = e =>
        {
            this.OnPointerExit(e)
        }
    }
    get Toggle()
    {
        return this.GetExtendToggle(EBaseComponents.Toggle)
    }
    get DraggableComponent()
    {
        return this.GetDraggable(EBaseComponents.Dragable)
    }
    get Uid()
    {
        return this.ItemData?.MyUid ?? -1
    }
    get ConfigId()
    {
        return this.ItemData?.MyConfigId ?? -1
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EBaseComponents.Dragable, UE.UIDraggableComponent], [EBaseComponents.Icon, UE.UITexture], [EBaseComponents.IconMask, UE.UITexture], [EBaseComponents.PnlOffset, UE.UIItem], [EBaseComponents.PnlRotate, UE.UIItem], [EBaseComponents.PnlFrame, UE.UIItem], [EBaseComponents.Toggle, UE.UIExtendToggle], [EBaseComponents.ItemSellFx, UE.UIItem]]
    }
    OnStart()
    {
        this.FqS();
        this.kyr()
    }
    OnBeforeDestroy()
    {
        this.SWe();
        this.jyr()
    }
    kyr()
    {
        this.jyr();
        var e = this.GetRootItem();
        void 0 !== e && (this.SequencePlayer = new UiSequencePlayer_1.UiSequencePlayer(e); this.SequencePlayer.BindOnStartSequenceEvent(this.kqS); this.SequencePlayer.BindOnEndSequenceEvent(this.GqS))
    }
    jyr()
    {
        this.SequencePlayer?.Clear();
        this.SequencePlayer = void 0
    }
    FqS()
    {
        var e = this.GetExtendToggle(EBaseComponents.Toggle);
        void 0 !== e && (e.OnPointEnterCallBack.Bind(this.OqS), e.OnPointExitCallBack.Bind(this.qqS))
    }
    SWe()
    {
        var e = this.GetExtendToggle(EBaseComponents.Toggle);
        void 0 !== e && (e.OnPointEnterCallBack.Unbind(), e.OnPointExitCallBack.Unbind())
    }
    BindData(e, t; s = 0)
    {
        this.ActData = e;
        this.ItemData = t;
        this.GridSize = s
    }
    SetSelected(e)
    {
        this.GetItem(EBaseComponents.PnlFrame)?.SetUIActive(e), e && this.RootItem?.SetAsLastHierarchy()
    }
    ResetOnInit()
    {
        this.RootItem?.SetUIActive(!1)
    }
    RefreshBoundSize(e)
    {
        var t;
        void 0 === this.RootItem || !this.RootItem.IsValid() || this.GridSize <= 0 || void 0 === this.ItemData || (e = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(this.ItemData.MyConfigId, e),
        {
            RowSize: e,
            ColSize: t
        } = DangoBrawlUtil_1.DangoBrawlUtil.GetBoundSize(e); this.RootItem.SetWidth(t * this.GridSize); this.RootItem.SetHeight(e * this.GridSize))
    }
    RefreshShadow(e)
    {
        var t = this.GetTexture(EBaseComponents.Icon)?.GetOwner()?.GetComponentByClass(UE.UIEffectShadow.StaticClass());
        void 0 !== t && t.IsValid() && (t.shadowOffset = DangoBrawlUtil_1.DangoBrawlUtil.GetShadowOffset(e))
    }
    ApplyRotationToPnlRotate(e)
    {
        var t, s;
        i = this.GetItem(EBaseComponents.PnlRotate);
        void 0 !== i && i.IsValid() && void 0 !== this.ItemData && (s = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(this.ItemData.MyConfigId, DangoBrawlDefine_1.EDangoBrawlRotate.Direction0),
        {
            RowSize: s,
            ColSize: t
        } = DangoBrawlUtil_1.DangoBrawlUtil.GetBoundSize(s), s <= 0 || t <= 0 || (s = DangoBrawlDefine_1.DangoBrawlConst.DangoBrawlRotateAngle.length > e ? DangoBrawlDefine_1.DangoBrawlConst.DangoBrawlRotateAngle[e] : 0; i.SetUIRelativeRotation(new UE.Rotator(0, s, 0))))
    }
    RefreshPosition()
    {
        var e;
        void 0 !== this.RootItem && this.RootItem.IsValid() && this.ItemData instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData && (e = this.ItemData.MyLeftTopPos; this.Location.X = e.ColIndex * this.GridSize; this.Location.Y = -e.RowIndex * this.GridSize; this.Location.Z = 0; this.RootItem.SetUIRelativeLocation(this.Location))
    }
    RefreshIcon()
    {
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.ItemData.MyConfigId);
        if (void 0 !== e)
        {
            const o = [];
            if (this.CollectIconTextures(o), 0 !== o.length)
            {
                const a = this.ItemData.MyConfigId;
                var t = this.GetIconScale(e);
                e = e.IconRaycast;
                for (const s of o) s?.SetRelativeScale3D(new UE.Vector(t, t, t));
                e && ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.LGUIVertsData, (e, t) =>
                {
                    if (void 0 !== e && e.IsValid() && a === this.ItemData.MyConfigId)
                    {
                        var s = void 0 === e.SourceAsset ? "" : UE.KismetSystemLibrary.GetPathName(e.SourceAsset);
                        for (const i of o)
                            if (void 0 !== i && i.IsValid())
                            {
                                const n = i;
                                this.SetTextureByPath(s, n, void 0; e =>
                                {
                                    e && a === this.ItemData.MyConfigId && n?.SetSizeFromTexture()
                                })
                            }(this.GetDraggable(EBaseComponents.Dragable)?.GetOwner()?.GetComponentByClass(UE.UIRaycastRangeComponent.StaticClass()))?. SetVertsData(e)
                    }
                })
            }
        }
    }
    GetIconScale(e)
    {
        return e.IconBackpackScale
    }
    EnableFloatAnim()
    {
        return !0
    }
    CollectIconTextures(e)
    {
        var t = this.GetTexture(EBaseComponents.Icon);
        t = (void 0 !== t && e.push(t); this.GetTexture(EBaseComponents.IconMask));
        void 0 !== t && e.push(t)
    }
    OnStartSequenceEvent(e)
    {}
    OnEndSequenceEvent(e)
    {}
    OnPointerEnter(e)
    {
        this.EnableFloatAnim() && this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackItemFloatIn)
    }
    OnPointerExit(e)
    {
        this.EnableFloatAnim() && this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackItemFloatOut)
    }
}
exports.DangoBrawlItemViewBase = DangoBrawlItemViewBase;
//# sourceMappingURL=DangoBrawlItemViewBase.js.map
