"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ProjectionPhotoShowItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase");
class ProjectionPhotoShowItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.HMp = void 0, this.zSu = void 0, this._Fp = void 0, this.uFp = void 0, this.kB = !0, this.TCt = !1, this.bzt = !1, this.QMp = t => {
            t ? (this.Owt(2), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag)) : this.Owt(0)
        }, this.btu = () => {
            this.bzt && (this.Owt(1), this.TCt = !0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("LevelPlay", 31, "[ProjectionPhotoShowItem] OnPointEnter")
        }, this.XMp = () => {
            this.bzt && (this.Owt(0), this.TCt = !1, Log_1.Log.CheckInfo()) && Log_1.Log.Info("LevelPlay", 31, "[ProjectionPhotoShowItem] OnPointDrag")
        }, this.YMp = () => {
            this.bzt = !0
        }, this.zMp = () => {
            this.QMp(this.TCt), this.TCt = !1, this.bzt = !1
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite]
        ]
    }
    async OnBeforeStartAsync() {
        return this.HMp = this.GetButton(0), this.zSu = this.GetSprite(2), this._Fp = this.GetSprite(3), this.uFp = this.GetSprite(4), this.HMp.GetOwner().GetComponentByClass(UE.UIItem.StaticClass()).SetRaycastTarget(!0), this.SetHidden(!1), super.OnBeforeStartAsync()
    }
    OnStart() {
        super.OnStart(), this.HMp.OnPointEnterCallBack.Bind(this.btu), this.HMp.OnPointExitCallBack.Bind(this.XMp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoItemStartDrag, this.YMp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoItemEndDrag, this.zMp)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), this.HMp.OnPointEnterCallBack.Unbind(), this.HMp.OnPointExitCallBack.Unbind(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemStartDrag, this.YMp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemEndDrag, this.zMp)
    }
    OnAfterShow() {
        super.OnAfterShow(), this.SetHidden(this.kB)
    }
    SetHidden(t) {
        this.kB = t, this.HMp.GetOwner().GetComponentByClass(UE.UIItem.StaticClass()).SetUIActive(!this.kB)
    }
    Owt(t) {
        switch (t) {
            case 0:
                this.zSu.SetUIActive(!0), this._Fp.SetUIActive(!1), this.uFp.SetUIActive(!1);
                break;
            case 1:
                this.zSu.SetUIActive(!1), this._Fp.SetUIActive(!0), this.uFp.SetUIActive(!1);
                break;
            case 2:
                this.zSu.SetUIActive(!1), this._Fp.SetUIActive(!1), this.uFp.SetUIActive(!0)
        }
    }
}
exports.ProjectionPhotoShowItem = ProjectionPhotoShowItem;
//# sourceMappingURL=ProjectionPhotoShowItem.js.map