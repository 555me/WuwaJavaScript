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
        this.HMp = void 0;
        this.PhotoTexture = void 0;
        this.IpC = void 0;
        this.lFp = void 0;
        this.Ugo = void 0;
        this.kYo = !1;
        this.kB = !0;
        this.WMp = void 0;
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
        this.WMp = t
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        return super.OnBeforeStartAsync();
        this.HMp = this.GetButton(0);
        this.PhotoTexture = this.GetTexture(1);
        this.IpC = this.GetItem(2);
        this.lFp = this.GetItem(3);
        this.IpC.SetUIActive(this.kYo);
        this.lFp.SetUIActive(this.kYo);
        this.SetPhoto(this.WMp)
    }
    OnStart()
    {

        this.HMp.OnPointerBeginDragCallBack.Bind(this.pKe);
        this.HMp.OnPointerDragCallBack.Bind(this.vKe);
        this.HMp.OnPointerEndDragCallBack.Bind(this.SKe);
        this.HMp.OnPointDownCallBack.Bind(this.vjm);
        this.HMp.OnPointUpCallBack.Bind(this.kgo)
    }
    OnBeforeDestroy()
    {

        this.HMp.OnPointerBeginDragCallBack.Unbind();
        this.HMp.OnPointerDragCallBack.Unbind();
        this.HMp.OnPointerEndDragCallBack.Unbind();
        this.HMp.OnPointDownCallBack.Unbind();
        this.HMp.OnPointUpCallBack.Unbind()
    }
    OnAfterShow()
    {

        super.OnAfterShow();
        this.SetHidden(this.kB);
        this.HMp?.SetSelfInteractive(!this.kYo);
        this.lFp?.SetUIActive(this.kYo)
    }
    SetDisable(t)
    {

        this.kYo = t;
        this.lFp?.SetUIActive(this.kYo);
        this.IpC?.SetUIActive(this.kYo);
        this.HMp?.SetSelfInteractive(!t)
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
