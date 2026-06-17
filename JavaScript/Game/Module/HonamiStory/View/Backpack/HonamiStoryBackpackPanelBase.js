"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryBackpackPanelBase = void 0;
const UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class HonamiStoryBackpackPanelBase extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.OnEnterGridCb = void 0;
        this.OnExitGridCb = void 0;
        this.OnDownGridCb = void 0;
        this.OnCheckAttrGridCb = void 0;
        this.OnClickedGridCb = void 0;
        this.OnEnterItem = e =>
        {

            this.OnEnterGridCb && this.OnEnterGridCb(e; this.GetBackpackType())
        };
        this.OnExitItem = () =>
        {

            this.OnExitGridCb && this.OnExitGridCb()
        };
        this.OnDownItem = () =>
        {

            this.OnDownGridCb && this.OnDownGridCb()
        };
        this.OnClickItem = (e, t, a) =>
        {

            this.OnClickedGridCb && this.OnClickedGridCb(e, t, a; this.GetBackpackType())
        };
        this.OnCheckAttrItem = (e, t) =>
        {

            this.OnCheckAttrGridCb && this.OnCheckAttrGridCb(e, t)
        };
        this.InteractController = void 0
    }
    RegisterDragController(e)
    {

        this.InteractController = e
    }
    OnDragBegin(e, t)
    {

        return this.InteractController.DragBegin(this, t), !0
    }
    OnDrag(e, t)
    {

        return this.InteractController.OnDrag(e), !0
    }
    OnDragEnd(e, t)
    {

        this.InteractController.DragEnd(e, t)
    }
    RefreshSingleItem(e)
    {}
    GetCurrentGridListGamepad()
    {

        return []
    }
    CheckPositionValidGamepad(e)
    {

        return !1
    }
    OnScrollValueChangedGamepad(e)
    {}
    OnScrollToTopOrBottomGamepad(e)
    {}
    OnHoverGamepad(e, t, a)
    {}
    GetUpdateInfoInSameBackpackGamepad(e, t)
    {}
    GetUpdateInfoInSendBackpackGamepad(e, t, a)
    {}
    GetUpdateInfoInReceiveBackpackGamepad(e, t, a)
    {}
    GetExchangeItemSetGamepad(e, t)
    {}
}
exports.HonamiStoryBackpackPanelBase = HonamiStoryBackpackPanelBase;
//# sourceMappingURL=HonamiStoryBackpackPanelBase.js.map
