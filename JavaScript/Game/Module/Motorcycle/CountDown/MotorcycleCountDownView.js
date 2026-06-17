"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleCountDownView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
hideBattleUiChildren = [2, 3, 4, 38];
class MotorcycleCountDownView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.dJu = !1;
        this.Rki = 10;
        this.AYt = void 0;
        this.KWc = (e, t) =>
        {

            var i;
            e <= 0 ? this.Qtd() : (i = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(e); this.AYt?.SetText(i), e < this.Rki && this._gf())
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnStart()
    {

        this.AYt = this.GetText(0)
    }
    OnBeforeShow()
    {

        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(8, hideBattleUiChildren, !1)
    }
    OnAfterHide()
    {

        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(8, hideBattleUiChildren, !0)
    }
    OnAddEventListener()
    {

        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGamePlayCdChanged; this.KWc)
    }
    OnRemoveEventListener()
    {

        super.OnRemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGamePlayCdChanged; this.KWc)
    }
    Qtd()
    {

        ModelManager_1.ModelManager.GeneralLogicTreeModel.CountDownViewClosing = !0;
        this.CloseMe(e =>
        {

            e && (ModelManager_1.ModelManager.GeneralLogicTreeModel.CountDownViewClosing = !1)
        })
    }
    _gf()
    {

        this.dJu || (this.dJu = !0; this.UiViewSequence?.PlaySequence("Loop"))
    }
}
exports.MotorcycleCountDownView = MotorcycleCountDownView;
//# sourceMappingURL=MotorcycleCountDownView.js.map
