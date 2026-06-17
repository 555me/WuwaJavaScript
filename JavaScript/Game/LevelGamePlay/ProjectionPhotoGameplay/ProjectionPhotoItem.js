"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ProjectionPhotoItem = void 0;
const UE = require("ue");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
UiPanelBase_1 = require("../../Ui/Base/UiPanelBase");
class ProjectionPhotoItem extends UiPanelBase_1.UiPanelBase
{
    constructor(t)
    {
        super();
        this.dNp = void 0;
        this.PhotoTexture = void 0;
        this.IpC = void 0;
        this.i6p = void 0;
        this.Ugo = void 0;
        this.kYo = !1;
        this.kB = !0;
        this.fNp = void 0;
        this.pKe = t => !this.kYo && void 0 !== this.Ugo && void 0 !== t && (this.Ugo.StartDrag(this; this.PhotoTexture.GetTexture()), !0);
        this.vKe = t => !this.kYo && void 0 !== this.Ugo && void 0 !== t && (this.Ugo.UpdateDrag(), !0);
        this.SKe = t => !this.kYo && void 0 !== this.Ugo && (this.Ugo.StopDrag(), !0);
        this.vjm = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnProjectionPhotoItemPointDown)
        };
        this.kgo = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnProjectionPhotoItemPointUp)
        };
        this.fNp = t
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        return super.OnBeforeStartAsync();
        this.dNp = this.GetButton(0);
        this.PhotoTexture = this.GetTexture(1);
        this.IpC = this.GetItem(2);
        this.i6p = this.GetItem(3);
        this.IpC.SetUIActive(this.kYo);
        this.i6p.SetUIActive(this.kYo);
        this.SetPhoto(this.fNp)
    }
    OnStart()
    {
        this.dNp.OnPointerBeginDragCallBack.Bind(this.pKe);
        this.dNp.OnPointerDragCallBack.Bind(this.vKe);
        this.dNp.OnPointerEndDragCallBack.Bind(this.SKe);
        this.dNp.OnPointDownCallBack.Bind(this.vjm);
        this.dNp.OnPointUpCallBack.Bind(this.kgo)
    }
    OnBeforeDestroy()
    {
        this.dNp.OnPointerBeginDragCallBack.Unbind();
        this.dNp.OnPointerDragCallBack.Unbind();
        this.dNp.OnPointerEndDragCallBack.Unbind();
        this.dNp.OnPointDownCallBack.Unbind();
        this.dNp.OnPointUpCallBack.Unbind()
    }
    OnAfterShow()
    {
        super.OnAfterShow();
        this.SetHidden(this.kB);
        this.dNp?.SetSelfInteractive(!this.kYo);
        this.i6p?.SetUIActive(this.kYo)
    }
    SetDisable(t)
    {
        this.kYo = t;
        this.i6p?.SetUIActive(this.kYo);
        this.IpC?.SetUIActive(this.kYo);
        this.dNp?.SetSelfInteractive(!t)
    }
    SetHidden(t)
    {
        this.kB = t;
        this.RootItem.SetUIActive(!t)
    }
    async SetPhoto(t)
    {
        return new Promise(i =>
        {
            void 0 === t ? i() : this.SetTextureByPath(t; this.PhotoTexture, void 0; t =>
            {
                i()
            })
        })
    }
    SetDragItem(t)
    {
        this.Ugo = t
    }
}
exports.ProjectionPhotoItem = ProjectionPhotoItem;
//# sourceMappingURL=ProjectionPhotoItem.js.map
