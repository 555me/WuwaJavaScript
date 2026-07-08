"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WorldMapExtraUiPanel = void 0;
const UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class WorldMapExtraUiPanel extends UiPanelBase_1.UiPanelBase
{
    constructor(e, t)
    {
        super();
        this.PanelName = e;
        this.ExtraUiPanelComponent = t;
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
    OnClickMarks(e, t)
    {
        return !1
    }
    GetCustomClickRange()
    {}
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
    GetIsMapRangeVisible()
    {
        return !1
    }
    GetIsMultiMapVisible()
    {
        return !1
    }
    GetStartSequenceInfo()
    {}
    GetBackgroundMusicAudioEvent()
    {}
    SetOpenParam(e)
    {
        this.OpenParam = e
    }
}
exports.WorldMapExtraUiPanel = WorldMapExtraUiPanel;
//# sourceMappingURL=WorldMapExtraUiPanel.js.map
