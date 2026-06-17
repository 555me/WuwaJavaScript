"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ProjectionPhotoShowItem = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GlobalData_1 = require("../../GlobalData");
UiPanelBase_1 = require("../../Ui/Base/UiPanelBase");
BASELINE_WIDTH = 1920;
BASELINE_HEIGHT = 1080;
DEBUG_PRINT_DURATION_SEC = 5;
DEBUG_PRINT_DECIMALS = 3;
class ProjectionPhotoShowItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.HMp = void 0;
        this.zSu = void 0;
        this._Fp = void 0;
        this.uFp = void 0;
        this.kB = !0;
        this.TCt = !1;
        this.bzt = !1;
        this.QMp = t =>
        {

            t ? (this.Owt(2), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag)) : this.Owt(0)
        };
        this.btu = () =>
        {

            this.bzt && (this.Owt(1); this.TCt = !0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("LevelPlay", 31, "[ProjectionPhotoShowItem] OnPointEnter")
        };
        this.Rtu = () =>
        {

            this.bzt && (this.Owt(0); this.TCt = !1, Log_1.Log.CheckInfo()) && Log_1.Log.Info("LevelPlay", 31, "[ProjectionPhotoShowItem] OnPointDrag")
        };
        this.YMp = () =>
        {

            this.bzt = !0
        };
        this.zMp = () =>
        {

            this.QMp(this.TCt);
            this.TCt = !1;
            this.bzt = !1
        };
        this.ZL1 = () =>
        {

            this.At0()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UISprite], [3, UE.UISprite], [4, UE.UISprite]]
    }
    async OnBeforeStartAsync()
    {

        return this.HMp = this.GetButton(0);
        this.zSu = this.GetSprite(2);
        this._Fp = this.GetSprite(3);
        this.uFp = this.GetSprite(4);
        this.HMp.GetOwner().GetComponentByClass(UE.UIItem.StaticClass()).SetRaycastTarget(!0);
        this.SetHidden(!1), super.OnBeforeStartAsync()
    }
    OnStart()
    {

        super.OnStart();
        this.HMp.OnPointEnterCallBack.Bind(this.btu);
        this.HMp.OnPointExitCallBack.Bind(this.Rtu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoItemStartDrag; this.YMp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoItemEndDrag; this.zMp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoItemDragCancel; this.Rtu);
        this.At0(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged; this.ZL1)
    }
    OnBeforeDestroy()
    {

        super.OnBeforeDestroy();
        this.HMp.OnPointEnterCallBack.Unbind();
        this.HMp.OnPointExitCallBack.Unbind(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemStartDrag; this.YMp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemEndDrag; this.zMp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemDragCancel; this.Rtu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged; this.ZL1)
    }
    OnAfterShow()
    {

        super.OnAfterShow();
        this.SetHidden(this.kB)
    }
    SetHidden(t)
    {

        this.kB = t;
        this.HMp.GetOwner().GetComponentByClass(UE.UIItem.StaticClass()).SetUIActive(!this.kB)
    }
    At0()
    {

        var t, e, i, s, h;
        o = this.RootItem;
        !o || !(t = GlobalData_1.GlobalData.World) || !(e = UE.WidgetLayoutLibrary.GetViewportSize(t)) || e.X <= 0 || e.Y <= 0 || (s = BASELINE_WIDTH / BASELINE_HEIGHT; h = e.X / e.Y; i = s / Math.min(h, s); o.SetUIItemScale(new UE.Vector(i, i, 1)), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 31, "[ProjectionPhotoShowItem] UpdateRootScaleToMatch3D", ["viewport", e.X + "x" + e.Y], ["currentAspect", h], ["baselineAspect", s], ["correction", i]); o = h.toFixed(DEBUG_PRINT_DECIMALS); s = i.toFixed(DEBUG_PRINT_DECIMALS); h = `[Viewport] ${

e.X+"x"+e.Y
}  aspect=${

o
}  correction=` + s, UE.KismetSystemLibrary.PrintString(t, h, !0, !1, new UE.LinearColor(1, 1, 0, 1), DEBUG_PRINT_DURATION_SEC))
    }
    Owt(t)
    {

        switch (t)
        {

            case 0:
                this.zSu.SetUIActive(!0);
                this._Fp.SetUIActive(!1);
                this.uFp.SetUIActive(!1);
                break;
            case 1:
                this.zSu.SetUIActive(!1);
                this._Fp.SetUIActive(!0);
                this.uFp.SetUIActive(!1);
                break;
            case 2:
                this.zSu.SetUIActive(!1);
                this._Fp.SetUIActive(!1);
                this.uFp.SetUIActive(!0)
        }
    }
}
exports.ProjectionPhotoShowItem = ProjectionPhotoShowItem;
//# sourceMappingURL=ProjectionPhotoShowItem.js.map
