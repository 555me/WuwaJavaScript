"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeInfoTipsView = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../../../../Ui/Base/UiTickViewBase");
LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer");
ListSliderControl_1 = require("../../../../../ItemHint/Views/ListSliderControl");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
MAX_LIST_COUNT = 2;
ITEM_INTERVAL_TIME = 200;
ITEM_SLIDER_TIME = 200;
ITEM_SHOW_TIME = 1500;
class RoverlikeInfoTipsView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.e0i = void 0;
        this.Vld = () => new FloatTipsItem;
        this.r0i = () => !ModelManager_1.ModelManager.RoverlikeModel.IsFloatTextEmpty;
        this.HDe = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[1, UE.UIItem]]
    }
    OnStart()
    {
        var e;
        ModelManager_1.ModelManager.RoverlikeModel.IsFloatTextEmpty ? this.CloseMe() : ((e = this.GetItem(1)).SetUIActive(!1); this.e0i = new ListSliderControl_1.ListSliderControl(
        {
            CreateProxyFunction: this.Vld,
            ParentUi: this.GetRootItem(),
            CheckNext: this.r0i,
            ChildTemplate: e,
            MaxShowCount: MAX_LIST_COUNT,
            AddItemTime: ITEM_INTERVAL_TIME,
            ItemShowTime: ITEM_SHOW_TIME,
            ItemSliderTime: ITEM_SLIDER_TIME,
            TickMode: 1,
            FinishCallback: this.HDe
        }); this.e0i.DisEnableParentLayout())
    }
    OnBeforeDestroy()
    {}
    OnTick(e)
    {
        this.e0i?.Tick(e)
    }
}
exports.RoverlikeInfoTipsView = RoverlikeInfoTipsView;
class FloatTipsItem extends ListSliderControl_1.SliderItem
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0;
        this.Pe = void 0;
        this.K3t = e =>
        {
            "Start" === e ? this.FinishPlayStart() : "Close" === e && this.FinishPlayEnd()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnStart()
    {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.SPe.BindSequenceCloseEvent(this.K3t)
    }
    OnBeforeDestroy()
    {
        this.SPe && (this.SPe.Clear(); this.SPe = void 0)
    }
    PlayStart()
    {
        this.SPe.PlayLevelSequenceByName("Start")
    }
    PlayEnd()
    {
        this.SPe.PlayLevelSequenceByName("Close")
    }
    OnActiveStatusChange(e)
    {}
    async AsyncLoadUiResource()
    {
        this.Pe = ModelManager_1.ModelManager.RoverlikeModel.ShiftFloatText();
        this.Pe && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0); this.Pe.TextKey, ...this.Pe.TextParam)
    }
}
//# sourceMappingURL=RoverlikeInfoTipsView.js.map
