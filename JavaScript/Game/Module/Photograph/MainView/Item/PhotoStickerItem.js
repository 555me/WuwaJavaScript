"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoStickerItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiTransformDragController_1 = require("../../../Util/UiTransformDragController");
class PhotoStickerItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.fCd = new UiTransformDragController_1.UiTransformDragController;
        this.OnSelectMe = t =>
        {};
        this.OnDeleteMe = t =>
        {};
        this.NCM = void 0;
        this.EgM = ResourceSystem_1.ResourceSystem.InvalidId;
        this.lPe = () =>
        {
            this.OnDeleteMe(this)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIDraggableComponent], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UILangTexture], [6, UE.UIItem]];
        this.BtnBindInfo = [[3;
this.lPe]]
    }
    OnStart()
    {
        var t = this.GetDraggable(0);
        t && this.NCM && (this.fCd.Init(t; this.NCM); this.fCd.SetScaleItem(this.GetTexture(1)); this.fCd.EnableDrag(); this.fCd.BindTransformButton(this.GetButton(4), !1), t.OnPointerDownCallBack.Bind(() =>
        {
            this.fCd.IsEnabled && this.OnSelectMe(this)
        }))
    }
    SetData(t)
    {
        this.fCd.SetScaleRange(t.MinScale, t.MaxScale);
        const s = this.GetTexture(1);
        i = this.GetLangTexture(5);
        this.IgM(), t.IsMultilingual ? this.EgM = ResourceSystem_1.ResourceSystem.LoadAsync(t.LangPicturePath, UE.LGUILangTextureData, (t, e) =>
        {
            this.EgM = ResourceSystem_1.ResourceSystem.InvalidId, i?.IsValid() && (t?.IsValid() ? (i.SetLangTextureData(t), s?.SetSizeFromTexture(); this.fCd.RefreshScaleBaseSize()) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "贴纸多语言图片数据加载失败", ["路径", e]))
        }, 102) : (i?.SetLangTextureData(void 0); this.SetTextureByPath(t.PicturePath, s, void 0, () =>
        {
            s?.SetSizeFromTexture();
            this.fCd.RefreshScaleBaseSize()
        }))
    }
    IgM()
    {
        this.EgM !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.EgM); this.EgM = ResourceSystem_1.ResourceSystem.InvalidId)
    }
    SetSelected(t)
    {
        this.GetItem(2)?.SetUIActive(t)
    }
    ChangeScaleByDelta(t)
    {
        this.fCd.ChangeScaleByDelta(t)
    }
    MoveByDelta(t, e)
    {
        this.fCd.MoveByDelta(t, e)
    }
    SetHotKeyVisible(t)
    {
        this.GetItem(6)?.SetUIActive(t)
    }
    SetEditable(t)
    {
        this.fCd.SetEnabled(t);
        this.GetButton(3)?.SetSelfInteractive(t), t || this.SetSelected(!1)
    }
    OnBeforeDestroy()
    {
        this.IgM();
        this.fCd.Dispose();
        this.NCM = void 0
    }
    SetBoundActor(t)
    {
        this.NCM = t
    }
}
exports.PhotoStickerItem = PhotoStickerItem;
//# sourceMappingURL=PhotoStickerItem.js.map
