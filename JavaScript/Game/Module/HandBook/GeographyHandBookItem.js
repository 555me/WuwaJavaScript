"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GeographyHandBookItem = void 0;
const UE = require("ue");
ModelManager_1 = require("../../Manager/ModelManager");
GridProxyAbstract_1 = require("../Util/Grid/GridProxyAbstract");
GenericLayoutNew_1 = require("../Util/Layout/GenericLayoutNew");
GeographyHandBookChildItem_1 = require("./GeographyHandBookChildItem");
HandBookDefine_1 = require("./HandBookDefine");
class GeographyHandBookItem extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.VZt = void 0;
        this.Cei = [];
        this.gei = [];
        this.fei = [];
        this.WZt = (e, t, i) =>
        {

            t = new GeographyHandBookChildItem_1.GeographyHandBookChildItem(t);
            return t.Refresh(e, !1, i);
            this.fei.push(t),
            {

                Key: i,
                Value: t
            }
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIGridLayout]]
    }
    OnStart()
    {

        this.VZt = new GenericLayoutNew_1.GenericLayoutNew(this.GetGridLayout(1); this.WZt)
    }
    Refresh(e, t, i)
    {

        this.Cei = e.HandBookList;
        this.Cei.sort((e, t) => e.Id - t.Id);
        this.GetText(0).ShowTextNew(e.Type.TypeDescription);
        this.gei = [];
        var r = this.Cei.length;
        for (let e = 0; e < r; e++)
        {

            var o = this.Cei[e];
            s = new HandBookDefine_1.HandBookCommonItemData;
            h = ModelManager_1.ModelManager.HandBookModel.GetHandBookInfo(2, o.Id);
            a = void 0 === h;
            h = void 0 !== h && !h.IsRead;
            s.Config = o;
            s.IsLock = a;
            s.IsNew = h;
            this.gei.push(s)
        }
        this.fei = [];
        this.VZt.RebuildLayoutByDataNew(this.gei)
    }
    GetChildItemList()
    {

        return this.fei
    }
    OnBeforeDestroy()
    {

        this.VZt && (this.VZt.ClearChildren(); this.VZt = void 0);
        this.Cei = [];
        this.gei = [];
        this.fei = []
    }
}
exports.GeographyHandBookItem = GeographyHandBookItem;
//# sourceMappingURL=GeographyHandBookItem.js.map
