"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WheelTowerSeasonScoreItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
SmallItemGrid_1 = require("../../../../../Common/SmallItemGrid/SmallItemGrid");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class WheelTowerSeasonScoreItem extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.Pe = void 0;
        this.gOe = void 0;
        this.qsi = void 0;
        this.OnClickToGet = void 0;
        this.hJs = () =>
        {

            var e = this.Pe.Score > this.Pe.CurScore;
            t = this.Pe.Score <= this.Pe.CurScore;
            i = this.Pe.IsReceived;
            s = this.Pe.MotorPreviewId;
            i || e ? 0 < s ? ControllerHolder_1.ControllerHolder.MotorcycleDiyController.OpenMotorGeneralPreviewView(s) : ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.qsi[0].ItemId) : t && this.OnClickToGet?.()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture], [2, UE.UIText]]
    }
    OnStart()
    {

        this.gOe = new SmallItemGrid_1.SmallItemGrid;
        this.gOe.Initialize(this.GetItem(0).GetOwner());
        this.gOe.BindOnCanExecuteChange(() => !1);
        this.gOe.BindOnExtendToggleClicked(this.hJs)
    }
    Refresh(e, t, i)
    {

        this.Pe = e;
        this.GetText(2).SetText(e.Score.toString());
        e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(this.Pe.DropId);
        this.qsi = e[0];
        this.cNe()
    }
    cNe()
    {

        var e = this.Pe.Score > this.Pe.CurScore;
        t = this.Pe.Score <= this.Pe.CurScore;
        i = this.Pe.IsReceived;
        t = {

            Data: this.Pe,
            Type: 4,
            ItemConfigId: this.qsi[0].ItemId,
            BottomText: this.qsi[1].toString(),
            IsReceivableVisible: t && !i,
            IsReceivedVisible: i,
            IsRedDotVisible: t && !i
        };
        this.gOe.Apply(t);
        this.gOe.SetLockBlackBigVisible(e)
    }
}
exports.WheelTowerSeasonScoreItem = WheelTowerSeasonScoreItem;
//# sourceMappingURL=WheelTowerSeasonScoreItem.js.map
