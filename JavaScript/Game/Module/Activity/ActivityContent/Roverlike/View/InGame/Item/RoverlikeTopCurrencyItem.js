"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeTopCurrencyItem = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../../../../Common/LevelSequencePlayer");
class RoverlikeTopCurrencyItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.W3v = 0;
        this.v01 = 0;
        this.SPe = void 0;
        this.hBy = e =>
        {
            "Up" === e && this.GetText(2)?.SetUIActive(!1)
        };
        this.yUv = e =>
        {
            var t = ModelManager_1.ModelManager.RoverlikeModel;
            t.InstanceData && e === t.GoldItemId && this.bl(!0)
        };
        this.X3v = () =>
        {
            ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.v01)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIText], [3, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.X3v]]
    }
    SetBtnEnable(e)
    {
        this.GetButton(0)?.SetSelfInteractive(e)
    }
    bl(e = !1)
    {
        var t = ModelManager_1.ModelManager.RoverlikeModel.Gold;
        this.GetText(1).SetText(t.toString()), e && this.Y3v(t - this.W3v);
        this.W3v = t
    }
    Y3v(e)
    {
        var t;
        0 !== e && ((t = this.GetText(2)).SetText(0 < e ? "+" + e : e.toString()); t.SetChangeColor(e < 0, t.changeColor); t.SetUIActive(!0); this.SPe?.PlayOrReplaySequenceByName("Up"))
    }
    OnStart()
    {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem());
        this.SPe.BindSequenceCloseEvent(this.hBy);
        this.InitCurrency()
    }
    InitCurrency()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel;
        this.v01 = e.GoldItemId ?? 0;
        this.v01 && this.SetItemIcon(this.GetTexture(3); this.v01);
        this.GetText(2).SetUIActive(!1);
        this.bl()
    }
    BeginShow()
    {
        this.bl(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerCurrencyChange; this.yUv)
    }
    BeginHide()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerCurrencyChange; this.yUv)
    }
    OnBeforeDestroy()
    {
        this.SPe?.Clear();
        this.SPe = void 0
    }
}
exports.RoverlikeTopCurrencyItem = RoverlikeTopCurrencyItem;
//# sourceMappingURL=RoverlikeTopCurrencyItem.js.map
