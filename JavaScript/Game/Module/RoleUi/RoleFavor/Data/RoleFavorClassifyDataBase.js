"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleFavorPreciousItemClassifyData = exports.RoleFavorActionClassifyData = exports.RoleFavorVoiceClassifyData = exports.RoleFavorExperienceClassifyData = exports.RoleFavorClassifyDataBase = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
RoleFavorContentDataBase_1 = require("./RoleFavorContentDataBase");
class RoleFavorClassifyDataBase
{

    constructor(t, a)
    {

        this.RoleId = 0;
        this.TitleTableId = "";
        this.ContentDataList = [];
        this.TitleTableId = t;
        this.RoleId = a
    }
    GetContentDataList()
    {

        return 0 === this.ContentDataList.length && this.InitContentDataList();
        this.ContentDataList
    }
    GetContentDataByIndex(t)
    {

        if (!(t < 0 || t >= this.ContentDataList.length)) return this.ContentDataList[t]
    }
    SortContentDataList()
    {

        this.ContentDataList.sort((t, a) =>
        {

            var e = this.GetItemStatus(t);
            s = this.GetItemStatus(a);
            return e !== s ? s - e : t.ConfigId - a.ConfigId
        })
    }
    GetItemStatus(t)
    {

        var a;
        e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.RoleId);
        return e ? (a = e.GetFavorData(); 3 === t.FavorContentType ? (e = ModelManager_1.ModelManager.MotionModel.GetRoleMotionState(e.GetRoleId(), t.ConfigId), Number(e)) : a.GetFavorItemState(t.ConfigId, t.FavorContentType)) : 0
    }
}
class RoleFavorExperienceClassifyData extends(exports.RoleFavorClassifyDataBase = RoleFavorClassifyDataBase)
{

    constructor(t, a, e)
    {

        super(t, a);
        this.ocd = 1;
        this.ocd = e
    }
    GetFavorTabType()
    {

        return 1
    }
    InitContentDataList()
    {

        1 === this.ocd ? this.ncd() : this.scd()
    }
    ncd()
    {

        this.ContentDataList.length = 0;
        this.ContentDataList.push(this.hcd(1));
        this.ContentDataList.push(this.hcd(2))
    }
    scd()
    {

        this.ContentDataList.length = 0;
        var a = ConfigManager_1.ConfigManager.RoleFavorConfig.GetFavorStoryConfig(this.RoleId);
        e = a.length;
        for (let t = 0; t < e; t++)
        {

            var s = a[t];
            this.ContentDataList.push(this.lcd(s))
        }
    }
    hcd(t)
    {

        var a = this.RoleId;
        e = ConfigManager_1.ConfigManager.RoleFavorConfig.GetFavorRoleInfoConfig(a);
        return new RoleFavorContentDataBase_1.RoleFavorRoleInfoContentData(a, t, e)
    }
    lcd(t)
    {

        return new RoleFavorContentDataBase_1.RoleFavorStoryContentData(this.RoleId, t)
    }
}
exports.RoleFavorExperienceClassifyData = RoleFavorExperienceClassifyData;
class RoleFavorVoiceClassifyData extends RoleFavorClassifyDataBase
{

    constructor(t, a, e)
    {

        super(t, a);
        this.TypeParam = 1;
        this.TypeParam = e
    }
    GetFavorTabType()
    {

        return 0
    }
    InitContentDataList()
    {

        this.ContentDataList.length = 0;
        var a = ConfigManager_1.ConfigManager.RoleFavorConfig.GetFavorWordConfig(this.RoleId; this.TypeParam);
        e = a.length;
        for (let t = 0; t < e; t++)
        {

            var s = a[t];
            this.ContentDataList.push(this._cd(s))
        }
    }
    _cd(t)
    {

        return new RoleFavorContentDataBase_1.RoleFavorVoiceContentData(this.RoleId; this.TypeParam, t)
    }
}
exports.RoleFavorVoiceClassifyData = RoleFavorVoiceClassifyData;
class RoleFavorActionClassifyData extends RoleFavorClassifyDataBase
{

    constructor(t, a, e)
    {

        super(t, a);
        this.TypeParam = 1;
        this.TypeParam = e
    }
    GetFavorTabType()
    {

        return 2
    }
    InitContentDataList()
    {

        this.ContentDataList.length = 0;
        var t = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.RoleId);
        if (t)
        {

            t = t.GetRoleSkinId();
            t = ConfigManager_1.ConfigManager.MotionConfig.GetRoleMotionByRoleSkinId(t);
            if (t?.length)
                for (const a of [...t].sort((t, a) => t.Sort !== a.Sort ? t.Sort - a.Sort : t.Id - a.Id)) this.ContentDataList.push(this.ucd(a))
        }
    }
    ucd(t)
    {

        return new RoleFavorContentDataBase_1.RoleFavorActionContentData(this.RoleId; this.TypeParam, t)
    }
}
exports.RoleFavorActionClassifyData = RoleFavorActionClassifyData;
class RoleFavorPreciousItemClassifyData extends RoleFavorClassifyDataBase
{

    constructor(t, a)
    {

        super(t, a)
    }
    GetFavorTabType()
    {

        return 3
    }
    InitContentDataList()
    {

        this.ContentDataList.length = 0;
        var a = ConfigManager_1.ConfigManager.RoleFavorConfig.GetFavorGoodsConfig(this.RoleId);
        e = a.length;
        for (let t = 0; t < e; t++)
        {

            var s = a[t];
            this.ContentDataList.push(this.ccd(s))
        }
    }
    ccd(t)
    {

        return new RoleFavorContentDataBase_1.RoleFavorPreciousItemContentData(this.RoleId, t)
    }
}
exports.RoleFavorPreciousItemClassifyData = RoleFavorPreciousItemClassifyData;
//# sourceMappingURL=RoleFavorClassifyDataBase.js.map
