"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorFightGridTemplateData = exports.MotorFightGridItem = void 0;
const UE = require("ue");
SyncGridProxyAbstract_1 = require("../../../../../Util/Grid/SyncGridProxyAbstract");
MotorFightGridMediumItemGrid_1 = require("./MotorFightGridMediumItemGrid");
class MotorFightGridItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.Data = void 0;
        this.IsSelected = t => !1;
        this.Q$l = void 0;
        this.OnClickCb = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    OnStart()
    {

        this.Q$l = new MotorFightGridMediumItemGrid_1.MotorFightGridMediumItemGrid;
        this.Q$l.CreateThenShowByActor(this.GetItem(0).GetOwner());
        this.Q$l.OnClickCallBack = this.OnClickCb
    }
    Refresh(t)
    {

        this.Data = t;
        this.Q$l?.Refresh(t);
        t = this.IsSelected(t.Id);
        this.Q$l?.SetToggleState(t)
    }
    SetToggleState(t)
    {

        this.Q$l?.SetToggleState(t)
    }
}
exports.MotorFightGridItem = MotorFightGridItem;
class MotorFightGridTemplateData
{

    constructor()
    {

        this.Data = void 0;
        this.IsSelected = t => !1;
        this.OnClickCb = void 0
    }
    GetTemplateIndex()
    {

        return 1
    }
    CreateProxy()
    {

        const i = new MotorFightGridItem;
        return i.OnClickCb = t =>
        {

            this.OnClickCb(t, i.GridIndex)
        };
        i.IsSelected = this.IsSelected, i
    }
}
exports.MotorFightGridTemplateData = MotorFightGridTemplateData;
//# sourceMappingURL=MotorFightGridItem.js.map
