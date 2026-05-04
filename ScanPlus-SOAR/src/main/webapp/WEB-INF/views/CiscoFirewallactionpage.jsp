<div class="row">
    <div class="col-md-6">
        <label for="sevieritytype" style="margin-left: 6%" >Source IP Type</label>
        <!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
        <div id="sourceSevierity" style="width: 90%;color: #6c7293; background-color: #2A3038;height:36px;margin-left:6%">
            <select id="source_flow" name="source_flow" class="form-control" style="width: 88%; height: 36px ;margin-left: 6%" data-toogle="tooltip"  onchange="getsourceipp(this.value);">
                <option value="-1">Please Select Source IP </option>
                <option value="local">Event Sourde IP</option>
                <option value="custom">Custom</option>
            </select>
        </div>
    </div>
    <div class="col-md-6">
        <div id ="customsource_divofSorceIp" style=" margin-left: 1%;" >
            <label for="rulemsgupdate"> Custom Source IP</label>
            <input type="text" id="custom_source_ipval"  name="custom_source_ipval" style="color: #6c7293; background-color: #2A3038;width: 90%;height: 36px; margin-bottom: 5%;" class="frulemsgorm-control" placeholder=" Enter Source IP" tabindex="4">
        </div>

    </div>
</div>
<div class="row">
    <div class="col-md-6">
        <label for="rulemsgupdate" style="margin-left:6%"> User Name </label>
        <input type="text" id="username" tabindex="4" name="username" style="margin-left:6%; width: 89%;height: 36px;color: #6c7293; background-color: #2A3038;" class="frulemsgorm-control" placeholder="  Enter User Name" tabindex="4">
    </div>
    <div class="col-md-6">
        <label for="rulemsgupdate" style="margin-left:1%"> Password </label>
        <input type="password" id="password" tabindex="4" name="password" style="margin-left:1%; width: 89%;height: 36px;color: #6c7293; background-color: #2A3038;" class="frulemsgorm-control" placeholder="  Enter Password" tabindex="4">
    </div>
</div>
