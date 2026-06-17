"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WorldMapExtraUiPanel = void 0;
const UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class WorldMapExtraUiPanel extends UiPanelBase_1.UiPanelBase
{
    constructor(e, r)
    {
        super();
        this.PanelName = e;
        this.ExtraUiPanelComponent = r;
        this.OpenParam = void 0;
        this.ClickMarkItemRet = {
            IsExtraUiLogic: !1,
            IsNeedSelected: !0
        }
    }
    GetScaleSlider()
    {}
    OnHandleShowParam(e)
    {}
    OnClickEmpty(e)
    {
        return !1
    }
    OnClickMarkItem(e)
    {
        return this.ClickMarkItemRet
    }
    OnClickMarks(e, r)
    {
        return !1
    }
    GetIsEnableMapScale()
    {
        return !0
    }
    GetIsEnableMapCursorButton()
    {
        return !0
    }
    OnPointerDrag(e)
    {
        return !1
    }
    CloseMe()
    {
        this.ExtraUiPanelComponent.CloseUi(this)
    }
    GetDefaultMapScale()
    {
        return 0
    }
    GetMaxMapScale()
    {
        return 0
    }
    GetMinMapScale()
    {
        return 0
    }
    GetTileRange()
    {}
    GetUnlockFogs()
    {}
    GetIsShowPlayerMark()
    {
        return !1
    }
    GetExtraMarkTypes()
    {
        return []
    }
    GetExtraMarkIds()
    {}
    GetIsShowAreaMarkProgress()
    {
        return !1
    }
    GetIsCanAutoPilotTrack()
    {
        return !1
    }
    GetStartSequenceInfo()
    {
        return {
            ResourceId: "",
            SequenceType: "Start"
        }
    }
}
exports.WorldMapExtraUiPanel = WorldMapExtraUiPanel;
//# sourceMappingURL=WorldMapExtraUiPanel.js.map
